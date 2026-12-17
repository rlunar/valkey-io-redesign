"""Private S3 origin behind CloudFront for the valkey.io mockup.

The content is public marketing material, so viewers are anonymous. The bucket
itself is never public: only CloudFront can read it (origin access control).
"""

import os
import re

from aws_cdk import (
    CfnOutput,
    CfnParameter,
    Duration,
    RemovalPolicy,
    Size,
    Stack,
    aws_cloudfront as cloudfront,
    aws_cloudfront_origins as origins,
    aws_certificatemanager as acm,
    aws_cloudwatch as cloudwatch,
    aws_cloudwatch_actions as cw_actions,
    aws_iam as iam,
    aws_kms as kms,
    aws_route53 as route53,
    aws_route53_targets as r53_targets,
    aws_s3 as s3,
    aws_s3_deployment as s3_deployment,
    aws_sns as sns,
    aws_sns_subscriptions as subscriptions,
    aws_wafv2 as wafv2,
)
from constructs import Construct

# Astro builds /commands/set/ as /commands/set/index.html. S3 has no directory
# index, so rewrite viewer requests before they reach the origin. Also redirect
# the old site's URL aliases.
INDEX_REWRITE = """\
function redirect(location) {
  return { statusCode: 301, statusDescription: 'Moved Permanently', headers: { location: { value: location } } };
}
function handler(event) {
  var request = event.request;
  var uri = request.uri;
  // Old valkey.io URLs: /commands/SET/ (uppercase aliases) and /docs/topics/...
  if (uri.indexOf('/commands/') === 0 && uri !== uri.toLowerCase()) return redirect(uri.toLowerCase());
  if (uri.indexOf('/docs/topics/') === 0) return redirect(uri.slice(5));
  var aliases = { '/connect.html': '/connect/', '/code_of_conduct.html': '/code_of_conduct/', '/slack.html': '/slack/' };
  if (aliases[uri]) return redirect(aliases[uri]);
  if (uri.endsWith('/')) {
    request.uri = uri + 'index.html';
  } else if (uri.indexOf('.', uri.lastIndexOf('/')) === -1) {
    return redirect(uri + '/');
  }
  return request;
}
"""

# Enforced by CloudFront on every response. The site ships inline scripts and styles
# (Astro/Starlight), so those two stay on 'unsafe-inline'. Everything else is locked
# to this origin. Embeds (YouTube, the perf dashboard) are allowed over HTTPS only.
CSP = "; ".join([
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: https:",
    "font-src 'self' data:",
    "connect-src 'self'",
    "media-src 'self'",
    "frame-src https:",
    "frame-ancestors 'self'",
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
    "upgrade-insecure-requests",
])


def _flag(node, name: str, default: str) -> bool:
    return str(node.try_get_context(name) or default).lower() == "true"


class WebsiteStack(Stack):
    def __init__(self, scope: Construct, construct_id: str, *, site_asset_path: str, **kwargs: object) -> None:
        super().__init__(scope, construct_id, **kwargs)

        publisher_principal_arn = CfnParameter(
            self,
            "PublisherPrincipalArn",
            type="String",
            allowed_pattern=r"^arn:aws:iam::[0-9]{12}:(role|user)/.+$",
            constraint_description="IAM role or user ARN. Not an STS assumed-role session ARN.",
            description="IAM role or user allowed to assume the website publisher role.",
        )

        # Access logs for the bucket and the distribution. CloudFront standard logging
        # writes with ACLs, so this bucket cannot use BUCKET_OWNER_ENFORCED.
        log_bucket = s3.Bucket(
            self,
            "LogBucket",
            block_public_access=s3.BlockPublicAccess.BLOCK_ALL,
            encryption=s3.BucketEncryption.S3_MANAGED,
            enforce_ssl=True,
            object_ownership=s3.ObjectOwnership.BUCKET_OWNER_PREFERRED,
            versioned=True,
            lifecycle_rules=[s3.LifecycleRule(
                expiration=Duration.days(90),
                noncurrent_version_expiration=Duration.days(7),
            )],
            removal_policy=RemovalPolicy.RETAIN,
        )

        site_bucket = s3.Bucket(
            self,
            "SiteBucket",
            block_public_access=s3.BlockPublicAccess.BLOCK_ALL,
            encryption=s3.BucketEncryption.S3_MANAGED,
            enforce_ssl=True,
            object_ownership=s3.ObjectOwnership.BUCKET_OWNER_ENFORCED,
            versioned=True,
            lifecycle_rules=[s3.LifecycleRule(noncurrent_version_expiration=Duration.days(30))],
            server_access_logs_bucket=log_bucket,
            server_access_logs_prefix="s3/",
            removal_policy=RemovalPolicy.RETAIN,
        )

        rewrite = cloudfront.Function(
            self,
            "IndexRewrite",
            code=cloudfront.FunctionCode.from_inline(INDEX_REWRITE),
            runtime=cloudfront.FunctionRuntime.JS_2_0,
            comment="Maps directory URLs to index.html.",
        )

        # Security headers on every response, including a Content-Security-Policy.
        # Closed to crawlers and AI training unless `-c allow_crawlers=true`:
        # X-Robots-Tag covers every response, including .md, .json and .txt files
        # that cannot carry a <meta name="robots"> tag.
        allow_crawlers = _flag(self.node, "allow_crawlers", "false")
        headers_policy = cloudfront.ResponseHeadersPolicy(
            self,
            "SecurityHeaders",
            comment="Security headers with CSP (valkey.io mockup)",
            security_headers_behavior=cloudfront.ResponseSecurityHeadersBehavior(
                content_security_policy=cloudfront.ResponseHeadersContentSecurityPolicy(
                    content_security_policy=CSP, override=True
                ),
                content_type_options=cloudfront.ResponseHeadersContentTypeOptions(override=True),
                frame_options=cloudfront.ResponseHeadersFrameOptions(
                    frame_option=cloudfront.HeadersFrameOption.SAMEORIGIN, override=True
                ),
                referrer_policy=cloudfront.ResponseHeadersReferrerPolicy(
                    referrer_policy=cloudfront.HeadersReferrerPolicy.STRICT_ORIGIN_WHEN_CROSS_ORIGIN, override=True
                ),
                strict_transport_security=cloudfront.ResponseHeadersStrictTransportSecurity(
                    access_control_max_age=Duration.seconds(63072000),
                    include_subdomains=True,
                    preload=True,
                    override=True,
                ),
            ),
            custom_headers_behavior=cloudfront.ResponseCustomHeadersBehavior(
                custom_headers=[
                    cloudfront.ResponseCustomHeader(
                        header="Permissions-Policy",
                        value="camera=(), microphone=(), geolocation=(), payment=()",
                        override=True,
                    ),
                    *([] if allow_crawlers else [cloudfront.ResponseCustomHeader(
                        header="X-Robots-Tag", value="noindex, nofollow", override=True
                    )]),
                ]
            ),
        )

        # Optional custom domain. Needed for TLS 1.2 or newer: the default
        # *.cloudfront.net certificate is fixed at TLSv1.
        #   -c domain_name=www.example.org -c hosted_zone_name=example.org -c hosted_zone_id=Z123
        #     -> issues a DNS-validated ACM certificate and creates the A/AAAA records.
        #   -c domain_name=www.example.org -c certificate_arn=arn:aws:acm:us-east-1:...
        #     -> uses an existing certificate; create the DNS record yourself.
        domain_name = self.node.try_get_context("domain_name")
        zone_id = self.node.try_get_context("hosted_zone_id")
        zone_name = self.node.try_get_context("hosted_zone_name")
        certificate_arn = self.node.try_get_context("certificate_arn")
        zone = None
        certificate = None
        if domain_name:
            if not re.fullmatch(r"[A-Za-z0-9.-]+", domain_name):
                raise ValueError(f"domain_name must be a plain host name, got {domain_name!r}")
            if certificate_arn:
                certificate = acm.Certificate.from_certificate_arn(self, "Certificate", certificate_arn)
            elif zone_id and zone_name:
                zone = route53.HostedZone.from_hosted_zone_attributes(
                    self, "Zone", hosted_zone_id=zone_id, zone_name=zone_name
                )
                certificate = acm.Certificate(
                    self, "Certificate", domain_name=domain_name, validation=acm.CertificateValidation.from_dns(zone)
                )
            else:
                raise ValueError("domain_name needs certificate_arn, or hosted_zone_id and hosted_zone_name")

        # WAF (CloudFront scope, so this stack must stay in us-east-1). Turn off with `-c waf=false`.
        web_acl = None
        if _flag(self.node, "waf", "true"):
            def managed(name: str, priority: int) -> wafv2.CfnWebACL.RuleProperty:
                return wafv2.CfnWebACL.RuleProperty(
                    name=name,
                    priority=priority,
                    override_action=wafv2.CfnWebACL.OverrideActionProperty(none={}),
                    statement=wafv2.CfnWebACL.StatementProperty(
                        managed_rule_group_statement=wafv2.CfnWebACL.ManagedRuleGroupStatementProperty(
                            vendor_name="AWS", name=name
                        )
                    ),
                    visibility_config=wafv2.CfnWebACL.VisibilityConfigProperty(
                        cloud_watch_metrics_enabled=True, metric_name=name, sampled_requests_enabled=True
                    ),
                )

            web_acl = wafv2.CfnWebACL(
                self,
                "WebAcl",
                scope="CLOUDFRONT",
                default_action=wafv2.CfnWebACL.DefaultActionProperty(allow={}),
                visibility_config=wafv2.CfnWebACL.VisibilityConfigProperty(
                    cloud_watch_metrics_enabled=True, metric_name="ValkeyIoWebAcl", sampled_requests_enabled=True
                ),
                rules=[
                    wafv2.CfnWebACL.RuleProperty(
                        name="RateLimitPerIp",
                        priority=0,
                        action=wafv2.CfnWebACL.RuleActionProperty(block={}),
                        statement=wafv2.CfnWebACL.StatementProperty(
                            rate_based_statement=wafv2.CfnWebACL.RateBasedStatementProperty(
                                limit=2000, aggregate_key_type="IP"
                            )
                        ),
                        visibility_config=wafv2.CfnWebACL.VisibilityConfigProperty(
                            cloud_watch_metrics_enabled=True, metric_name="RateLimitPerIp", sampled_requests_enabled=True
                        ),
                    ),
                    managed("AWSManagedRulesAmazonIpReputationList", 10),
                    managed("AWSManagedRulesCommonRuleSet", 20),
                    managed("AWSManagedRulesKnownBadInputsRuleSet", 30),
                ],
            )

        distribution = cloudfront.Distribution(
            self,
            "Distribution",
            default_root_object="index.html",
            minimum_protocol_version=(
                cloudfront.SecurityPolicyProtocol.TLS_V1_2_2021 if certificate else None
            ),
            certificate=certificate,
            domain_names=[domain_name] if certificate else None,
            web_acl_id=web_acl.attr_arn if web_acl else None,
            log_bucket=log_bucket,
            log_file_prefix="cloudfront/",
            log_includes_cookies=False,
            default_behavior=cloudfront.BehaviorOptions(
                origin=origins.S3BucketOrigin.with_origin_access_control(site_bucket),
                allowed_methods=cloudfront.AllowedMethods.ALLOW_GET_HEAD,
                cached_methods=cloudfront.CachedMethods.CACHE_GET_HEAD,
                cache_policy=cloudfront.CachePolicy.CACHING_OPTIMIZED,
                compress=True,
                response_headers_policy=headers_policy,
                viewer_protocol_policy=cloudfront.ViewerProtocolPolicy.HTTPS_ONLY,
                function_associations=[
                    cloudfront.FunctionAssociation(
                        function=rewrite, event_type=cloudfront.FunctionEventType.VIEWER_REQUEST
                    )
                ],
            ),
            # S3 with OAC returns 403 for missing keys when the caller lacks ListBucket.
            error_responses=[
                cloudfront.ErrorResponse(http_status=403, response_http_status=404, response_page_path="/404.html", ttl=Duration.minutes(1)),
                cloudfront.ErrorResponse(http_status=404, response_http_status=404, response_page_path="/404.html", ttl=Duration.minutes(1)),
            ],
            enable_ipv6=True,
            http_version=cloudfront.HttpVersion.HTTP2_AND_3,
        )

        if zone is not None:
            route53.ARecord(self, "AliasA", zone=zone, record_name=domain_name,
                            target=route53.RecordTarget.from_alias(r53_targets.CloudFrontTarget(distribution)))
            route53.AaaaRecord(self, "AliasAAAA", zone=zone, record_name=domain_name,
                               target=route53.RecordTarget.from_alias(r53_targets.CloudFrontTarget(distribution)))

        # Alarms. CloudFront and WAF metrics live in us-east-1, where this stack runs.
        alarm_key = kms.Key(self, "AlarmKey", enable_key_rotation=True, description="Encrypts the alarm topic.")
        alarm_key.add_to_resource_policy(iam.PolicyStatement(
            actions=["kms:Decrypt", "kms:GenerateDataKey*"],
            principals=[iam.ServicePrincipal("cloudwatch.amazonaws.com")],
            resources=["*"],
            conditions={"StringEquals": {"aws:SourceAccount": self.account}},
        ))
        alarm_topic = sns.Topic(self, "AlarmTopic", master_key=alarm_key, enforce_ssl=True)
        alarm_email = self.node.try_get_context("alarm_email")
        if alarm_email:
            alarm_topic.add_subscription(subscriptions.EmailSubscription(alarm_email))
        alarm_action = cw_actions.SnsAction(alarm_topic)

        def cf_metric(name: str, statistic: str = "Average") -> cloudwatch.Metric:
            return cloudwatch.Metric(
                namespace="AWS/CloudFront",
                metric_name=name,
                dimensions_map={"DistributionId": distribution.distribution_id, "Region": "Global"},
                statistic=statistic,
                period=Duration.minutes(5),
            )

        for alarm_id, metric, threshold in (
            ("Errors5xx", cf_metric("5xxErrorRate"), 5),
            ("Errors4xx", cf_metric("4xxErrorRate"), 30),
        ):
            alarm = cloudwatch.Alarm(
                self,
                alarm_id,
                metric=metric,
                threshold=threshold,
                evaluation_periods=3,
                datapoints_to_alarm=2,
                comparison_operator=cloudwatch.ComparisonOperator.GREATER_THAN_THRESHOLD,
                treat_missing_data=cloudwatch.TreatMissingData.NOT_BREACHING,
                alarm_description=f"CloudFront {metric.metric_name} above {threshold}% for the valkey.io mockup.",
            )
            alarm.add_alarm_action(alarm_action)

        if web_acl is not None:
            blocked = cloudwatch.Metric(
                namespace="AWS/WAFV2",
                metric_name="BlockedRequests",
                dimensions_map={"WebACL": "ValkeyIoWebAcl", "Rule": "ALL", "Region": "Global"},
                statistic="Sum",
                period=Duration.minutes(5),
            )
            cloudwatch.Alarm(
                self,
                "WafBlocked",
                metric=blocked,
                threshold=500,
                evaluation_periods=1,
                comparison_operator=cloudwatch.ComparisonOperator.GREATER_THAN_THRESHOLD,
                treat_missing_data=cloudwatch.TreatMissingData.NOT_BREACHING,
                alarm_description="WAF blocked more than 500 requests in 5 minutes.",
            ).add_alarm_action(alarm_action)

        s3_deployment.BucketDeployment(
            self,
            "InitialWebsiteDeployment",
            sources=[s3_deployment.Source.asset(site_asset_path)],
            destination_bucket=site_bucket,
            distribution=distribution,
            distribution_paths=["/*"],
            cache_control=[s3_deployment.CacheControl.from_string("public, max-age=300")],
            # The design previews under d/<name>/ are a separate deployment (below); never prune them here.
            exclude=["d/*/*"],
            prune=True,
            retain_on_delete=True,
        )

        # Optional design previews (scripts/package-designs.mjs writes dist-designs-site/d/<name>/).
        # Hosted on the same distribution at /d/<name>/. Skipped when the folder does not exist.
        designs_path = self.node.try_get_context("designs_asset_path") or os.path.join(
            os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "dist-designs-site", "d"
        )
        if os.path.isdir(designs_path):
            s3_deployment.BucketDeployment(
                self,
                "DesignPreviews",
                sources=[s3_deployment.Source.asset(designs_path)],
                destination_bucket=site_bucket,
                destination_key_prefix="d",
                distribution=distribution,
                distribution_paths=["/d/*"],
                cache_control=[s3_deployment.CacheControl.from_string("public, max-age=300")],
                memory_limit=1024,
                ephemeral_storage_size=Size.gibibytes(2),
                prune=True,
                retain_on_delete=False,
            )

        def grant_publish(role: iam.Role) -> None:
            role.add_to_policy(iam.PolicyStatement(
                sid="ListWebsiteBucket",
                actions=["s3:GetBucketLocation", "s3:ListBucket"],
                resources=[site_bucket.bucket_arn],
            ))
            role.add_to_policy(iam.PolicyStatement(
                sid="PublishWebsiteObjects",
                actions=["s3:AbortMultipartUpload", "s3:DeleteObject", "s3:PutObject"],
                resources=[site_bucket.arn_for_objects("*")],
            ))
            role.add_to_policy(iam.PolicyStatement(
                sid="InvalidateWebsiteCache",
                actions=["cloudfront:CreateInvalidation", "cloudfront:GetInvalidation"],
                resources=[distribution.distribution_arn],
            ))

        publisher_role = iam.Role(
            self,
            "WebsitePublisherRole",
            assumed_by=iam.ArnPrincipal(publisher_principal_arn.value_as_string),
            description="Publishes built files and invalidates this stack's distribution.",
            max_session_duration=Duration.hours(1),
        )
        grant_publish(publisher_role)

        # Optional GitHub Actions deploy role (OIDC, no stored keys). Created only
        # when the `github_repo` context is set (cdk.json, written by
        # scripts/enable_github_deploy.sh). Removing it deletes the role on next deploy.
        github_repo = self.node.try_get_context("github_repo")
        if github_repo:
            if not re.fullmatch(r"[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+", github_repo):
                raise ValueError(f"github_repo must look like owner/name, got {github_repo!r}")
            environment = self.node.try_get_context("github_environment") or "valkey-io-mockup"
            if not re.fullmatch(r"[A-Za-z0-9_.-]+", environment):
                raise ValueError(f"github_environment must be a plain name, got {environment!r}")
            provider_arn = self.node.try_get_context("github_oidc_provider_arn")
            if provider_arn:
                provider = iam.OidcProviderNative.from_oidc_provider_arn(self, "GitHubOidc", provider_arn)
            else:
                # One provider per URL per account: pass github_oidc_provider_arn if it already exists.
                provider = iam.OidcProviderNative(
                    self,
                    "GitHubOidc",
                    url="https://token.actions.githubusercontent.com",
                    client_ids=["sts.amazonaws.com"],
                    removal_policy=RemovalPolicy.RETAIN,
                )
            github_role = iam.Role(
                self,
                "GitHubDeployRole",
                # Only jobs that run in this repo's protected environment can assume it.
                assumed_by=iam.WebIdentityPrincipal(
                    provider.oidc_provider_arn,
                    conditions={
                        "StringEquals": {
                            "token.actions.githubusercontent.com:aud": "sts.amazonaws.com",
                            "token.actions.githubusercontent.com:sub": f"repo:{github_repo}:environment:{environment}",
                        }
                    },
                ),
                description=f"GitHub Actions deploy for {github_repo} (environment {environment}).",
                max_session_duration=Duration.hours(1),
            )
            grant_publish(github_role)
            github_role.add_to_policy(iam.PolicyStatement(
                sid="ReadStackOutputs",
                actions=["cloudformation:DescribeStacks"],
                resources=[self.format_arn(service="cloudformation", resource="stack", resource_name=f"{self.stack_name}/*")],
            ))
            CfnOutput(self, "GitHubDeployRoleArn", value=github_role.role_arn, description="Set as AWS_DEPLOY_ROLE_ARN in the GitHub environment.")

        url_host = domain_name if certificate and domain_name else distribution.distribution_domain_name
        CfnOutput(self, "WebsiteUrl", value=f"https://{url_host}", description="HTTPS URL.")
        CfnOutput(self, "LogBucketName", value=log_bucket.bucket_name, description="Access logs (S3 and CloudFront).")
        CfnOutput(self, "AlarmTopicArn", value=alarm_topic.topic_arn, description="Subscribe to receive alarms.")
        CfnOutput(self, "SiteBucketName", value=site_bucket.bucket_name, description="Private content bucket.")
        CfnOutput(self, "DistributionId", value=distribution.distribution_id, description="CloudFront distribution ID.")
        CfnOutput(self, "PublisherRoleArn", value=publisher_role.role_arn, description="Role used by scripts/publish_website.sh.")
