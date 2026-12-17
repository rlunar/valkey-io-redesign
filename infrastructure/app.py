#!/usr/bin/env python3
"""CDK entry point for the valkey.io mockup site (private S3 + CloudFront)."""

import os
from pathlib import Path

import aws_cdk as cdk
from cdk_nag import AwsSolutionsChecks, NagPackSuppression, NagSuppressions

from website_stack import WebsiteStack

app = cdk.App()
project_root = Path(__file__).resolve().parent.parent
configured = app.node.try_get_context("site_asset_path")
site_asset_path = Path(configured or project_root / "dist").resolve()

if not (site_asset_path / "index.html").is_file():
    raise FileNotFoundError(
        f"No built site at {site_asset_path}. Run `pnpm install && pnpm build` "
        "in the valkey.io directory first, or pass `-c site_asset_path=/abs/path`."
    )

stack = WebsiteStack(
    app,
    "ValkeyIoMockupStack",
    site_asset_path=str(site_asset_path),
    env=cdk.Environment(account=os.environ.get("CDK_DEFAULT_ACCOUNT"), region="us-east-1"),
    description="valkey.io mockup: private S3 origin behind an HTTPS-only CloudFront distribution.",
    termination_protection=True,
)

# Security checks run on every synth. A finding fails the build (`cdk synth --strict`).
cdk.Aspects.of(app).add(AwsSolutionsChecks(verbose=True))

# Each suppression below is a deliberate, reviewed exception.
NagSuppressions.add_stack_suppressions(stack, [
    NagPackSuppression(
        id="AwsSolutions-CFR1",
        reason="Public marketing site for anonymous viewers worldwide; geo restriction is not wanted.",
    ),
    NagPackSuppression(
        id="AwsSolutions-S1",
        reason="The log bucket is the destination for access logs; it does not log itself.",
    ),
    NagPackSuppression(
        id="AwsSolutions-CFR4",
        reason="TLS 1.2 is enforced when a custom domain is set (-c domain_name). Without one the default cloudfront.net certificate fixes TLSv1; this is a mockup-only fallback.",
    ),
    NagPackSuppression(
        id="AwsSolutions-IAM4",
        reason="Managed policy is attached by the CDK BucketDeployment and log-retention helper Lambdas.",
    ),
    NagPackSuppression(
        id="AwsSolutions-IAM5",
        reason="Wildcards are scoped to this site bucket's objects, the CDK asset bucket and this distribution (publisher role, BucketDeployment, KMS data keys).",
    ),
    NagPackSuppression(
        id="AwsSolutions-L1",
        reason="The BucketDeployment helper Lambda runtime is chosen by aws-cdk-lib.",
    ),
])

app.synth()
