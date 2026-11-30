"""Private S3 origin behind CloudFront for the valkey.io mockup.

The content is public marketing material, so viewers are anonymous. The bucket
itself is never public: only CloudFront can read it (origin access control).
"""

import re

from aws_cdk import (
    CfnOutput,
    CfnParameter,
    Duration,
    RemovalPolicy,
    Stack,
    aws_cloudfront as cloudfront,
    aws_cloudfront_origins as origins,
    aws_iam as iam,
    aws_s3 as s3,
    aws_s3_deployment as s3_deployment,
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

        site_bucket = s3.Bucket(
            self,
            "SiteBucket",
            block_public_access=s3.BlockPublicAccess.BLOCK_ALL,
            encryption=s3.BucketEncryption.S3_MANAGED,
            enforce_ssl=True,
            object_ownership=s3.ObjectOwnership.BUCKET_OWNER_ENFORCED,
            versioned=True,
            lifecycle_rules=[s3.LifecycleRule(noncurrent_version_expiration=Duration.days(30))],
            removal_policy=RemovalPolicy.RETAIN,
        )

        rewrite = cloudfront.Function(
            self,
            "IndexRewrite",
            code=cloudfront.FunctionCode.from_inline(INDEX_REWRITE),
            runtime=cloudfront.FunctionRuntime.JS_2_0,
            comment="Maps directory URLs to index.html.",
        )

        # Closed to crawlers and AI training unless `-c allow_crawlers=true`:
        # X-Robots-Tag covers every response, including .md, .json and .txt files
        # that cannot carry a <meta name="robots"> tag. The security headers match
        # the managed SecurityHeadersPolicy used when crawlers are allowed.
        allow_crawlers = str(self.node.try_get_context("allow_crawlers") or "false").lower() == "true"
        if allow_crawlers:
            headers_policy = cloudfront.ResponseHeadersPolicy.SECURITY_HEADERS
        else:
            headers_policy = cloudfront.ResponseHeadersPolicy(
                self,
                "NoIndexSecurityHeaders",
                comment="Managed security headers plus X-Robots-Tag noindex (valkey.io mockup)",
                security_headers_behavior=cloudfront.ResponseSecurityHeadersBehavior(
                    content_type_options=cloudfront.ResponseHeadersContentTypeOptions(override=True),
                    frame_options=cloudfront.ResponseHeadersFrameOptions(
                        frame_option=cloudfront.HeadersFrameOption.SAMEORIGIN, override=False
                    ),
                    referrer_policy=cloudfront.ResponseHeadersReferrerPolicy(
                        referrer_policy=cloudfront.HeadersReferrerPolicy.STRICT_ORIGIN_WHEN_CROSS_ORIGIN, override=False
                    ),
                    strict_transport_security=cloudfront.ResponseHeadersStrictTransportSecurity(
                        access_control_max_age=Duration.seconds(31536000), override=False
                    ),
                    xss_protection=cloudfront.ResponseHeadersXSSProtection(protection=True, mode_block=True, override=False),
                ),
                custom_headers_behavior=cloudfront.ResponseCustomHeadersBehavior(
                    custom_headers=[
                        cloudfront.ResponseCustomHeader(header="X-Robots-Tag", value="noindex, nofollow", override=True)
                    ]
                ),
            )

        distribution = cloudfront.Distribution(
            self,
            "Distribution",
            default_root_object="index.html",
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
            # Note: the default *.cloudfront.net certificate is fixed at TLSv1.
            # Add a custom domain + ACM cert and set minimum_protocol_version=TLS_V1_2_2021.
            enable_ipv6=True,
            http_version=cloudfront.HttpVersion.HTTP2_AND_3,
        )

        s3_deployment.BucketDeployment(
            self,
            "InitialWebsiteDeployment",
            sources=[s3_deployment.Source.asset(site_asset_path)],
            destination_bucket=site_bucket,
            distribution=distribution,
            distribution_paths=["/*"],
            cache_control=[s3_deployment.CacheControl.from_string("public, max-age=300")],
            prune=True,
            retain_on_delete=True,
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

        CfnOutput(self, "WebsiteUrl", value=f"https://{distribution.distribution_domain_name}", description="HTTPS URL.")
        CfnOutput(self, "SiteBucketName", value=site_bucket.bucket_name, description="Private content bucket.")
        CfnOutput(self, "DistributionId", value=distribution.distribution_id, description="CloudFront distribution ID.")
        CfnOutput(self, "PublisherRoleArn", value=publisher_role.role_arn, description="Role used by scripts/publish_website.sh.")
