# valkey.io mockup: S3 + CloudFront

Private S3 bucket behind CloudFront. The site is public marketing content, so viewers are anonymous. The bucket is not public.

## Security
- Block Public Access (all four), TLS-only bucket policy, S3-managed encryption, versioning, 30-day noncurrent expiry, bucket retained on stack delete.
- CloudFront reads S3 through origin access control. Methods: GET and HEAD. HTTP is rejected (HTTPS only).
- Security headers on every response: HSTS (2 years, subdomains, preload), a Content-Security-Policy, nosniff, frame options, referrer policy and Permissions-Policy. `X-Robots-Tag: noindex, nofollow` is added while the mockup is closed to crawlers; `-c allow_crawlers=true` drops it (also build the site with `ALLOW_CRAWLERS=true`). The CSP keeps `'unsafe-inline'` for scripts and styles because Astro emits inline ones; if a page breaks, check the browser console for `Content-Security-Policy` errors and adjust `CSP` in `website_stack.py`. 403/404 map to `/404.html`.
- WAF (CloudFront scope): 2000 requests per 5 minutes per IP, plus the AWS managed IP reputation, common and known-bad-inputs rule groups. Turn off with `-c waf=false`.
- Access logs: S3 and CloudFront logs go to a separate encrypted log bucket, expired after 90 days.
- Alarms: CloudFront 5xx above 5%, 4xx above 30%, and more than 500 WAF blocks in 5 minutes, sent to a KMS-encrypted SNS topic. Add `-c alarm_email=you@example.org` and confirm the subscription email.
- `cdk-nag` (AWS Solutions pack) runs on every synth. Reviewed exceptions are in `app.py`. The stack has termination protection on.
- The Slidev deck in `slides/` is built into `dist/presentation/` by `pnpm build`, so it ships with the site in the same bucket and distribution at `/presentation/` (hash routing, because the function would redirect slide URLs). No stack change is needed. The initial deployment and the publisher script both upload all of `dist/`.
- A CloudFront Function maps `/dir/` to `/dir/index.html` (Astro directory output).
- The publisher role can only write this bucket and invalidate this distribution. It is assumed with temporary credentials. No access keys.
- Custom domain (needed for TLS 1.2 or newer; the default `*.cloudfront.net` certificate accepts TLS 1.0). The stack must stay in us-east-1.
  - Route 53 zone: `-c domain_name=www.example.org -c hosted_zone_name=example.org -c hosted_zone_id=Z123` issues a DNS-validated certificate and creates the A and AAAA records.
  - Other DNS: `-c domain_name=www.example.org -c certificate_arn=arn:aws:acm:us-east-1:...`, then add the CNAME yourself.
  - Put these in `cdk.json` `context` to keep them across deploys.

## Use
```sh
cd .. && scripts/test_mockup.sh          # local test first
cd infrastructure
./scripts/publish_website.sh             # first run creates the stack, later runs publish
./scripts/publish_website.sh -y          # publish without the confirmation prompt
```
Needs `aws`, `gum`, `pnpm`, Node >= 22.23.4, Python 3.10+. Use non-production credentials. First deploy asks for confirmation; `AUTO_DEPLOY=true` and `PUBLISHER_PRINCIPAL_ARN=arn:aws:iam::<acct>:role/<role>` skip it. Region is fixed to us-east-1.

Dry run without AWS: `PATH=$PWD/.venv/bin:$PATH CDK_DEFAULT_ACCOUNT=123456789012 npx cdk synth --strict` (needs `pip install -r requirements.txt`; set `JSII_RUNTIME_PACKAGE_CACHE=disabled` if jsii complains about directory ownership).

Adapted from `valkey.tv/infrastructure`.

## CI/CD (GitHub Actions)

Workflow: `.github/workflows/valkey-io-mockup.yml` at the repo root. It runs when `valkey.io/**` changes.

| Trigger | Jobs |
|---|---|
| Pull request | Build and test (`scripts/test_mockup.sh`), CDK synth. No AWS access. |
| Push to `main`, manual run | The same, then Deploy: S3 sync, CloudFront invalidation, anonymous smoke test. |

Deploy uses GitHub OIDC, so no AWS keys are stored in GitHub. The role can only be assumed by jobs running in the `valkey-io-mockup` environment of the configured repo, and it can only write this bucket, invalidate this distribution and read the stack outputs. Until `AWS_DEPLOY_ROLE_ARN` is set, the Deploy job skips with a warning.

One-time setup (after the stack exists):

```sh
AWS_PROFILE=<profile> ./scripts/enable_github_deploy.sh
```

It reuses the account's existing GitHub OIDC provider if there is one, saves `github_repo`/`github_environment` in `cdk.json` (commit it, or the next deploy removes the role), shows `cdk diff`, deploys after confirmation, and with `gh` logged in creates the environment and sets `AWS_DEPLOY_ROLE_ARN`. Then restrict the environment's deployment branches to `main` in the repo settings.
