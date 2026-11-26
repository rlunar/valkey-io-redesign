#!/usr/bin/env python3
"""CDK entry point for the valkey.io mockup site (private S3 + CloudFront)."""

import os
from pathlib import Path

import aws_cdk as cdk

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

WebsiteStack(
    app,
    "ValkeyIoMockupStack",
    site_asset_path=str(site_asset_path),
    env=cdk.Environment(account=os.environ.get("CDK_DEFAULT_ACCOUNT"), region="us-east-1"),
    description="valkey.io mockup: private S3 origin behind an HTTPS-only CloudFront distribution.",
)

app.synth()
