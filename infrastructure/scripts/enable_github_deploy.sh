#!/usr/bin/env bash
# Add a GitHub Actions deploy role (OIDC, no stored AWS keys) to ValkeyIoMockupStack,
# then point the GitHub environment at it.
#
# Usage: AWS_PROFILE=<profile> ./scripts/enable_github_deploy.sh
# Optional env: GITHUB_REPO=owner/name (default: from git origin), GITHUB_ENVIRONMENT
# (default: valkey-io-mockup), STACK_NAME, AUTO_APPROVE=true (skip confirmations).
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
INFRASTRUCTURE_DIR="$(cd "${SCRIPT_DIR}/.." && pwd)"
PROJECT_ROOT="$(cd "${INFRASTRUCTURE_DIR}/.." && pwd)"
NODE_VERSION_FILE="${PROJECT_ROOT}/.nvmrc"
STACK_NAME="${STACK_NAME:-ValkeyIoMockupStack}"
AWS_REGION="us-east-1"
GITHUB_ENVIRONMENT="${GITHUB_ENVIRONMENT:-valkey-io-mockup}"
AUTO_APPROVE="${AUTO_APPROVE:-false}"
OIDC_HOST="token.actions.githubusercontent.com"

for c in aws gum python3 git; do
  command -v "$c" >/dev/null 2>&1 || { echo "Required command not found: $c" >&2; exit 1; }
done
cd "${INFRASTRUCTURE_DIR}"

fail() { gum style --bold --foreground 196 "$1" >&2; exit 1; }
info() { gum style --foreground 245 "$1"; }
confirm() { [[ "${AUTO_APPROVE}" == "true" ]] || gum confirm "$1"; }

# Same Node loader as publish_website.sh (mise may put an old Node first on PATH).
ensure_node() {
  local ok='const [a,b,c]=process.versions.node.split(".").map(Number); (a>22||(a===22&&(b>23||(b===23&&c>=4)))).toString()'
  if command -v node >/dev/null 2>&1 && [[ "$(node -p "${ok}")" == "true" ]]; then return 0; fi
  export NVM_DIR="${NVM_DIR:-$HOME/.nvm}"
  [[ -s "${NVM_DIR}/nvm.sh" ]] || fail "Node >= 22.23.4 is required and nvm was not found at ${NVM_DIR}."
  set +u
  # shellcheck disable=SC1091
  . "${NVM_DIR}/nvm.sh" --no-use
  nvm use "$(cat "${NODE_VERSION_FILE}")" >/dev/null 2>&1 || nvm install "$(cat "${NODE_VERSION_FILE}")" >/dev/null
  local node_path
  node_path="$(nvm which "$(cat "${NODE_VERSION_FILE}")" 2>/dev/null || true)"
  [[ -x "${node_path}" ]] && export PATH="$(dirname "${node_path}"):${PATH}"
  hash -r
  set -u
  [[ "$(node -p "${ok}")" == "true" ]] || fail "Node $(node -v) is too old."
}
ensure_node

gum style --border rounded --border-foreground 212 --bold --foreground 212 --padding "0 2" --margin "1 0" \
  "valkey.io mockup: enable GitHub Actions deploy"

# 1. Repository and environment names
if [[ -z "${GITHUB_REPO:-}" ]]; then
  origin="$(git -C "${PROJECT_ROOT}" remote get-url origin 2>/dev/null || true)"
  GITHUB_REPO="$(sed -E 's#^(git@github\.com:|https://github\.com/)##; s#\.git$##' <<< "${origin}")"
fi
[[ "${GITHUB_REPO}" =~ ^[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+$ ]] || fail "Set GITHUB_REPO=owner/name (got '${GITHUB_REPO}')."
[[ "${GITHUB_ENVIRONMENT}" =~ ^[A-Za-z0-9_.-]+$ ]] || fail "GITHUB_ENVIRONMENT must be a plain name."

# 2. AWS identity and the existing stack
AWS_ARGS=(--region "${AWS_REGION}" --no-cli-pager)
[[ -n "${AWS_PROFILE:-}" ]] && AWS_ARGS+=(--profile "${AWS_PROFILE}")
read -r ACCOUNT CALLER < <(aws "${AWS_ARGS[@]}" sts get-caller-identity --query '[Account,Arn]' --output text) \
  || fail "No AWS credentials. Set AWS_PROFILE or log in, then retry."
aws "${AWS_ARGS[@]}" cloudformation describe-stacks --stack-name "${STACK_NAME}" >/dev/null 2>&1 \
  || fail "Stack ${STACK_NAME} not found in ${ACCOUNT}. Run ./scripts/publish_website.sh first."

# 3. Reuse the account's GitHub OIDC provider unless this stack already owns it
PROVIDER_ARN=""
owned="$(aws "${AWS_ARGS[@]}" cloudformation list-stack-resources --stack-name "${STACK_NAME}" \
  --query "StackResourceSummaries[?ResourceType=='AWS::IAM::OIDCProvider'].PhysicalResourceId" --output text)"
if [[ -z "${owned}" || "${owned}" == "None" ]]; then
  PROVIDER_ARN="$(aws "${AWS_ARGS[@]}" iam list-open-id-connect-providers --query 'OpenIDConnectProviderList[].Arn' --output text \
    | tr '\t' '\n' | grep -E ":oidc-provider/${OIDC_HOST}$" || true)"
fi
provider_note="${PROVIDER_ARN:-create a new one in this stack}"
[[ -n "${owned}" && "${owned}" != "None" ]] && provider_note="already managed by ${STACK_NAME}"

printf -v summary 'Account: %s\nCaller: %s\nStack: %s\nGitHub repo: %s\nGitHub environment: %s\nOIDC provider: %s\n\nThe new role can only be assumed by workflow jobs that run in\nthe "%s" environment of %s. It can write this\nsite bucket, invalidate this distribution and read the stack outputs.' \
  "${ACCOUNT}" "${CALLER}" "${STACK_NAME}" "${GITHUB_REPO}" "${GITHUB_ENVIRONMENT}" "${provider_note}" "${GITHUB_ENVIRONMENT}" "${GITHUB_REPO}"
gum style --border normal --border-foreground 214 --padding "1 2" "${summary}"
confirm "Add the GitHub deploy role to ${STACK_NAME} (IAM change)?" || { info "Cancelled; nothing changed."; exit 0; }

# 4. Persist the context in cdk.json so later deploys keep the role
node - "${GITHUB_REPO}" "${GITHUB_ENVIRONMENT}" "${PROVIDER_ARN}" <<'NODE'
const fs = require('fs');
const [repo, env, provider] = process.argv.slice(2);
const cfg = JSON.parse(fs.readFileSync('cdk.json', 'utf8'));
cfg.context = { ...cfg.context, github_repo: repo, github_environment: env };
if (provider) cfg.context.github_oidc_provider_arn = provider; else delete cfg.context.github_oidc_provider_arn;
fs.writeFileSync('cdk.json', JSON.stringify(cfg, null, 2) + '\n');
NODE
info "Saved github_* context in infrastructure/cdk.json (commit it)."

# 5. Toolchain, site build (the CDK app needs dist/), diff, deploy
[[ -x .venv/bin/python ]] || gum spin --title "Creating Python venv" -- python3 -m venv .venv
gum spin --title "Installing pinned CDK Python deps" --show-output -- .venv/bin/python -m pip install -q --disable-pip-version-check -r requirements.txt
gum spin --title "Installing pinned CDK CLI" --show-output -- npm ci --silent
if [[ ! -f "${PROJECT_ROOT}/dist/index.html" ]]; then
  gum spin --title "Building the site" --show-output -- bash -c "cd '${PROJECT_ROOT}' && pnpm install --frozen-lockfile && pnpm build"
fi
export PATH="${INFRASTRUCTURE_DIR}/.venv/bin:${PATH}"
npx cdk diff "${STACK_NAME}" ${AWS_PROFILE:+--profile "${AWS_PROFILE}"} 2>&1 | tail -n 40 || true
confirm "Deploy these changes?" || { info "Cancelled before deploy. cdk.json was updated."; exit 0; }
gum spin --title "Deploying ${STACK_NAME}" --show-output -- \
  npx cdk deploy "${STACK_NAME}" --require-approval never ${AWS_PROFILE:+--profile "${AWS_PROFILE}"}

ROLE_ARN="$(aws "${AWS_ARGS[@]}" cloudformation describe-stacks --stack-name "${STACK_NAME}" \
  --query "Stacks[0].Outputs[?OutputKey=='GitHubDeployRoleArn'].OutputValue" --output text)"
[[ "${ROLE_ARN}" == arn:aws:iam::* ]] || fail "Deploy finished but GitHubDeployRoleArn output is missing."
gum style --bold --foreground 42 "GitHub deploy role: ${ROLE_ARN}"

# 6. GitHub environment + variable (role ARN is not a secret)
if command -v gh >/dev/null 2>&1 && gh auth status >/dev/null 2>&1; then
  if confirm "Create environment '${GITHUB_ENVIRONMENT}' in ${GITHUB_REPO} and set AWS_DEPLOY_ROLE_ARN?"; then
    gh api -X PUT "repos/${GITHUB_REPO}/environments/${GITHUB_ENVIRONMENT}" >/dev/null
    gh variable set AWS_DEPLOY_ROLE_ARN --repo "${GITHUB_REPO}" --env "${GITHUB_ENVIRONMENT}" --body "${ROLE_ARN}"
    gum style --foreground 42 "Environment and variable set. Add deployment branch rules (main) in the repo settings."
    exit 0
  fi
fi
gum style --border normal --padding "1 2" "Finish in GitHub (Settings > Environments):
1. Create environment: ${GITHUB_ENVIRONMENT}
2. Deployment branches: main only
3. Variable AWS_DEPLOY_ROLE_ARN = ${ROLE_ARN}

Or: gh variable set AWS_DEPLOY_ROLE_ARN --repo ${GITHUB_REPO} --env ${GITHUB_ENVIRONMENT} --body ${ROLE_ARN}"
