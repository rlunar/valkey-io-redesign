#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
INFRASTRUCTURE_DIR="$(cd "${SCRIPT_DIR}/.." && pwd)"
PROJECT_ROOT="$(cd "${INFRASTRUCTURE_DIR}/.." && pwd)"
WEBSITE_DIR="${WEBSITE_DIR:-${PROJECT_ROOT}}"
STACK_NAME="${STACK_NAME:-ValkeyIoMockupStack}"
AWS_REGION="${AWS_REGION:-us-east-1}"
WAIT_FOR_INVALIDATION="${WAIT_FOR_INVALIDATION:-true}"
AUTO_APPROVE="${AUTO_APPROVE:-false}"
AUTO_DEPLOY="${AUTO_DEPLOY:-false}"
SITE_BUCKET_NAME="${SITE_BUCKET_NAME:-}"
DISTRIBUTION_ID="${DISTRIBUTION_ID:-}"
PUBLISHER_ROLE_ARN="${PUBLISHER_ROLE_ARN:-}"
PUBLISHER_PRINCIPAL_ARN="${PUBLISHER_PRINCIPAL_ARN:-}"
WEBSITE_URL=""
STACK_LOOKUP_ERROR=""
PUBLISHER_PRINCIPAL_PATTERN='^arn:aws:iam::[0-9]{12}:(role|user)/.+$'

usage() {
  cat <<'USAGE'
Usage: publish_website.sh [-y|--yes] [-h|--help]

Builds the site and publishes it to the ValkeyIoMockupStack bucket, then
invalidates CloudFront. Creates the stack on the first run.

  -y, --yes   Publish without the confirmation prompt (same as AUTO_APPROVE=true).
              Does not authorize creating the stack; that still needs AUTO_DEPLOY=true.
  -h, --help  Show this help.
USAGE
}

while (( $# )); do
  case "$1" in
    -y|--yes) AUTO_APPROVE=true ;;
    -h|--help) usage; exit 0 ;;
    *) printf 'Unknown option: %s\n\n' "$1" >&2; usage >&2; exit 2 ;;
  esac
  shift
done

cd "${INFRASTRUCTURE_DIR}"
NODE_VERSION_FILE="${PROJECT_ROOT}/.nvmrc"

missing_commands=()
for command_name in aws gum npm pnpm node; do
  if ! command -v "${command_name}" >/dev/null 2>&1; then
    missing_commands+=("${command_name}")
  fi
done

if (( ${#missing_commands[@]} > 0 )); then
  printf 'Required command(s) not found: %s\n' "${missing_commands[*]}" >&2
  exit 1
fi


# Load the Node version from .nvmrc through nvm when the active Node is too old.
ensure_node() {
  local ok='const [a,b,c]=process.versions.node.split(".").map(Number); (a>22||(a===22&&(b>23||(b===23&&c>=4)))).toString()'
  if command -v node >/dev/null 2>&1 && [[ "$(node -p "${ok}")" == "true" ]]; then
    return 0
  fi
  export NVM_DIR="${NVM_DIR:-$HOME/.nvm}"
  if [[ ! -s "${NVM_DIR}/nvm.sh" ]]; then
    gum style --bold --foreground 196 "Node >= 22.23.4 is required and nvm was not found at ${NVM_DIR}." >&2
    return 1
  fi
  set +u
  # shellcheck disable=SC1091
  . "${NVM_DIR}/nvm.sh" --no-use
  if ! nvm use "$(cat "${NODE_VERSION_FILE}")" >/dev/null 2>&1; then
    gum spin --spinner dot --title "Installing Node $(cat "${NODE_VERSION_FILE}") with nvm" --show-output -- \
      bash -c ". '${NVM_DIR}/nvm.sh' --no-use && nvm install \"\$(cat '${NODE_VERSION_FILE}')\""
    nvm use "$(cat "${NODE_VERSION_FILE}")" >/dev/null
  fi
  # nvm leaves an earlier tool-manager Node (mise, etc.) first on PATH; put nvm's Node first.
  local node_path
  node_path="$(nvm which "$(cat "${NODE_VERSION_FILE}")" 2>/dev/null || true)"
  [[ -x "${node_path}" ]] && export PATH="$(dirname "${node_path}"):${PATH}"
  hash -r
  set -u
  [[ "$(node -p "${ok}")" == "true" ]] || { gum style --bold --foreground 196 "Node $(node -v) at $(command -v node) is still too old (nvm which: ${node_path:-none}, NVM_DIR=${NVM_DIR})." >&2; return 1; }
  gum style --foreground 245 "Using Node $(node -v) via nvm."
}

ensure_node

if [[ "${AWS_REGION}" != "us-east-1" ]]; then
  gum style --bold --foreground 196 \
    "This CDK app is fixed to us-east-1; AWS_REGION=${AWS_REGION} is not supported." >&2
  exit 1
fi

handle_error() {
  local exit_code=$?
  trap - ERR
  gum style --bold --foreground 196 "Publish failed (exit ${exit_code})." >&2
  exit "${exit_code}"
}
trap handle_error ERR

is_valid_publisher_principal() {
  [[ "$1" =~ ${PUBLISHER_PRINCIPAL_PATTERN} ]]
}

gum style \
  --border rounded \
  --border-foreground 212 \
  --bold \
  --foreground 212 \
  --margin "1 0" \
  --padding "0 2" \
  "valkey.io Mockup Publisher"

SOURCE_AWS_ARGS=(--region "${AWS_REGION}" --no-cli-pager)
credential_source="default AWS credential chain"
if [[ -n "${AWS_PROFILE:-}" ]]; then
  SOURCE_AWS_ARGS+=(--profile "${AWS_PROFILE}")
  credential_source="AWS profile: ${AWS_PROFILE}"
fi

gum style --foreground 245 "Checking ${credential_source}..."
if ! caller_identity="$(
  aws "${SOURCE_AWS_ARGS[@]}" sts get-caller-identity \
    --query '[Account,Arn]' \
    --output text 2>&1
)"; then
  gum style --bold --foreground 196 "Unable to resolve the active AWS identity." >&2
  gum style --foreground 196 "${caller_identity}" >&2
  gum style --foreground 245 \
    "Authenticate the default credential chain or set AWS_PROFILE, then retry." >&2
  exit 1
fi
read -r AWS_ACCOUNT_ID AWS_CALLER_ARN <<< "${caller_identity}"

load_stack_outputs() {
  local stack_output_rows
  STACK_LOOKUP_ERROR=""

  if ! stack_output_rows="$(
    aws "${SOURCE_AWS_ARGS[@]}" cloudformation describe-stacks \
      --stack-name "${STACK_NAME}" \
      --query 'Stacks[0].Outputs[].[OutputKey,OutputValue]' \
      --output text 2>&1
  )"; then
    STACK_LOOKUP_ERROR="${stack_output_rows}"
    return 1
  fi

  while IFS=$'\t' read -r output_key output_value; do
    case "${output_key}" in
      SiteBucketName)
        [[ -n "${SITE_BUCKET_NAME}" ]] || SITE_BUCKET_NAME="${output_value}"
        ;;
      DistributionId)
        [[ -n "${DISTRIBUTION_ID}" ]] || DISTRIBUTION_ID="${output_value}"
        ;;
      PublisherRoleArn)
        [[ -n "${PUBLISHER_ROLE_ARN}" ]] || PUBLISHER_ROLE_ARN="${output_value}"
        ;;
      WebsiteUrl)
        WEBSITE_URL="${output_value}"
        ;;
    esac
  done <<< "${stack_output_rows}"
}

build_website() {
  local node_ok
  node_ok="$(node -p 'const [a,b,c]=process.versions.node.split(".").map(Number); (a>22||(a===22&&(b>23||(b===23&&c>=4)))).toString()')"
  if [[ "${node_ok}" != "true" ]]; then
    gum style --bold --foreground 196 \
      "Astro 7 needs Node 22.23.4 or newer; found $(node -v)." >&2
    return 1
  fi

  gum spin \
    --spinner dot \
    --title "Installing locked dependencies" \
    --show-output \
    -- pnpm --dir "${WEBSITE_DIR}" install --frozen-lockfile

  gum spin \
    --spinner dot \
    --title "Building the Astro site" \
    --show-output \
    -- pnpm --dir "${WEBSITE_DIR}" build
}

resolve_publisher_principal() {
  local role_name
  local role_lookup_error

  if [[ -n "${PUBLISHER_PRINCIPAL_ARN}" ]]; then
    if is_valid_publisher_principal "${PUBLISHER_PRINCIPAL_ARN}"; then
      return 0
    fi
    gum style --bold --foreground 196 \
      "PUBLISHER_PRINCIPAL_ARN is not a valid IAM role or user ARN." >&2
    return 1
  fi

  case "${AWS_CALLER_ARN}" in
    arn:aws:iam::*:role/*|arn:aws:iam::*:user/*)
      PUBLISHER_PRINCIPAL_ARN="${AWS_CALLER_ARN}"
      ;;
    arn:aws:sts::*:assumed-role/*)
      role_name="${AWS_CALLER_ARN#*:assumed-role/}"
      role_name="${role_name%%/*}"
      gum style --foreground 245 \
        "Resolving IAM role ${role_name} behind the current STS session..."
      if ! PUBLISHER_PRINCIPAL_ARN="$(
        aws "${SOURCE_AWS_ARGS[@]}" iam get-role \
          --role-name "${role_name}" \
          --query Role.Arn \
          --output text 2>&1
      )"; then
        role_lookup_error="${PUBLISHER_PRINCIPAL_ARN}"
        PUBLISHER_PRINCIPAL_ARN=""
        gum style --foreground 214 \
          "Automatic role lookup failed: ${role_lookup_error}" >&2
      fi
      ;;
  esac

  if is_valid_publisher_principal "${PUBLISHER_PRINCIPAL_ARN}"; then
    return 0
  fi

  if [[ "${AUTO_DEPLOY}" == "true" ]]; then
    gum style --bold --foreground 196 \
      "Set PUBLISHER_PRINCIPAL_ARN to an IAM role/user ARN when AUTO_DEPLOY=true." >&2
    return 1
  fi

  gum style --foreground 245 \
    "Enter the IAM role or user ARN allowed to assume the website publisher role."
  if ! PUBLISHER_PRINCIPAL_ARN="$(
    gum input \
      --placeholder "arn:aws:iam::${AWS_ACCOUNT_ID}:role/YourRole" \
      --prompt "Publisher principal ARN: "
  )"; then
    return 1
  fi

  if ! is_valid_publisher_principal "${PUBLISHER_PRINCIPAL_ARN}"; then
    gum style --bold --foreground 196 \
      "The publisher principal must be an IAM role/user ARN, not an STS session ARN." >&2
    return 1
  fi
}

prepare_infrastructure_dependencies() {
  if ! command -v python3 >/dev/null 2>&1; then
    gum style --bold --foreground 196 \
      "python3 is required for the initial CDK deployment." >&2
    return 1
  fi

  if [[ ! -x "${INFRASTRUCTURE_DIR}/.venv/bin/python" ]]; then
    gum spin \
      --spinner dot \
      --title "Creating the Python virtual environment" \
      --show-output \
      -- python3 -m venv "${INFRASTRUCTURE_DIR}/.venv"
  fi

  gum spin \
    --spinner dot \
    --title "Installing pinned Python CDK dependencies" \
    --show-output \
    -- "${INFRASTRUCTURE_DIR}/.venv/bin/python" -m pip install \
      --disable-pip-version-check \
      -r "${INFRASTRUCTURE_DIR}/requirements.txt"

  if [[ -f "${INFRASTRUCTURE_DIR}/package-lock.json" ]]; then
    gum spin \
      --spinner dot \
      --title "Installing the pinned CDK CLI" \
      --show-output \
      -- npm --prefix "${INFRASTRUCTURE_DIR}" ci
  else
    gum spin \
      --spinner dot \
      --title "Installing the CDK CLI" \
      --show-output \
      -- npm --prefix "${INFRASTRUCTURE_DIR}" install
  fi
}

deploy_initial_stack() {
  resolve_publisher_principal

  printf -v deployment_summary \
    'The stack is missing and must be created before publishing.\n\nStack: %s\nAccount: %s\nRegion: %s\nCredentials: %s\nCaller: %s\nPublisher principal: %s\n\nThis creates billable S3 and CloudFront resources.' \
    "${STACK_NAME}" \
    "${AWS_ACCOUNT_ID}" \
    "${AWS_REGION}" \
    "${credential_source}" \
    "${AWS_CALLER_ARN}" \
    "${PUBLISHER_PRINCIPAL_ARN}"

  gum style \
    --border normal \
    --border-foreground 214 \
    --padding "1 2" \
    "${deployment_summary}"

  if [[ "${AUTO_DEPLOY}" != "true" ]]; then
    if [[ "${AUTO_APPROVE}" == "true" ]]; then
      gum style --bold --foreground 196 \
        "The stack is missing. Set AUTO_DEPLOY=true to authorize non-interactive creation." >&2
      return 1
    fi

    if ! gum confirm \
      --affirmative "Deploy" \
      --negative "Cancel" \
      "Bootstrap and deploy ${STACK_NAME} now?"; then
      gum style --foreground 214 "Deployment cancelled; no AWS resources were changed."
      exit 0
    fi
  fi

  build_website
  prepare_infrastructure_dependencies

  gum spin \
    --spinner dot \
    --title "Bootstrapping CDK in ${AWS_ACCOUNT_ID}/${AWS_REGION}" \
    --show-output \
    -- env "PATH=${INFRASTRUCTURE_DIR}/.venv/bin:${PATH}" \
      npx --prefix "${INFRASTRUCTURE_DIR}" cdk bootstrap \
      "aws://${AWS_ACCOUNT_ID}/${AWS_REGION}"

  gum spin \
    --spinner dot \
    --title "Deploying ${STACK_NAME} and publishing the initial website" \
    --show-output \
    -- env "PATH=${INFRASTRUCTURE_DIR}/.venv/bin:${PATH}" \
      npx --prefix "${INFRASTRUCTURE_DIR}" cdk deploy "${STACK_NAME}" \
      --require-approval never \
      --parameters "${STACK_NAME}:PublisherPrincipalArn=${PUBLISHER_PRINCIPAL_ARN}"

  SITE_BUCKET_NAME=""
  DISTRIBUTION_ID=""
  PUBLISHER_ROLE_ARN=""
  WEBSITE_URL=""
  if ! load_stack_outputs; then
    gum style --bold --foreground 196 \
      "Deployment completed, but stack outputs could not be read." >&2
    gum style --foreground 196 "${STACK_LOOKUP_ERROR}" >&2
    return 1
  fi

  gum style --bold --foreground 42 \
    "Infrastructure deployed and the initial Astro site was published."
  if [[ -n "${WEBSITE_URL}" ]]; then
    gum style --foreground 45 "Website: ${WEBSITE_URL}"
  fi
  exit 0
}

gum style --foreground 245 \
  "Looking up ${STACK_NAME} in account ${AWS_ACCOUNT_ID}, region ${AWS_REGION}..."
if ! load_stack_outputs; then
  if [[ "${STACK_LOOKUP_ERROR}" == *"does not exist"* ]]; then
    deploy_initial_stack
  fi

  gum style --bold --foreground 196 \
    "Unable to read CloudFormation stack ${STACK_NAME}." >&2
  gum style --foreground 196 "${STACK_LOOKUP_ERROR}" >&2
  gum style --foreground 245 \
    "Check cloudformation:DescribeStacks permission, AWS_PROFILE, and AWS_REGION." >&2
  exit 1
fi

for value_name in SITE_BUCKET_NAME DISTRIBUTION_ID PUBLISHER_ROLE_ARN; do
  value="${!value_name}"
  if [[ -z "${value}" || "${value}" == "None" ]]; then
    gum style --bold --foreground 196 \
      "Stack ${STACK_NAME} has no usable ${value_name} output." >&2
    gum style --foreground 245 \
      "Confirm this stack was deployed from the current infrastructure code." >&2
    exit 1
  fi
done

build_website

printf -v publish_summary \
  'Stack: %s\nAccount: %s\nRegion: %s\nCredentials: %s\nCaller: %s\nSource: %s/dist\nDestination: s3://%s\nDistribution: %s' \
  "${STACK_NAME}" \
  "${AWS_ACCOUNT_ID}" \
  "${AWS_REGION}" \
  "${credential_source}" \
  "${AWS_CALLER_ARN}" \
  "${WEBSITE_DIR}" \
  "${SITE_BUCKET_NAME}" \
  "${DISTRIBUTION_ID}"

gum style \
  --border normal \
  --border-foreground 240 \
  --padding "1 2" \
  "${publish_summary}"

if [[ "${AUTO_APPROVE}" != "true" ]]; then
  if ! gum confirm \
    --affirmative "Publish" \
    --negative "Cancel" \
    "Sync this build to S3 and delete remote files absent from dist?"; then
    gum style --foreground 214 "Publish cancelled; no website files were changed."
    exit 0
  fi
fi

gum style --foreground 245 "Assuming the least-privilege publisher role..."
if ! role_credentials="$(
  aws "${SOURCE_AWS_ARGS[@]}" sts assume-role \
    --role-arn "${PUBLISHER_ROLE_ARN}" \
    --role-session-name "website-publish-$(date +%s)" \
    --duration-seconds 3600 \
    --query 'Credentials.[AccessKeyId,SecretAccessKey,SessionToken]' \
    --output text 2>&1
)"; then
  gum style --bold --foreground 196 \
    "Unable to assume publisher role ${PUBLISHER_ROLE_ARN}." >&2
  gum style --foreground 196 "${role_credentials}" >&2
  gum style --foreground 245 \
    "Confirm the active principal has sts:AssumeRole and matches PublisherPrincipalArn." >&2
  exit 1
fi
read -r AWS_ACCESS_KEY_ID AWS_SECRET_ACCESS_KEY AWS_SESSION_TOKEN <<< "${role_credentials}"
export AWS_ACCESS_KEY_ID AWS_SECRET_ACCESS_KEY AWS_SESSION_TOKEN
unset AWS_PROFILE AWS_DEFAULT_PROFILE

AWS_TARGET_ARGS=(--region "${AWS_REGION}" --no-cli-pager)

gum spin \
  --spinner dot \
  --title "Uploading website files to S3" \
  --show-output \
  -- aws "${AWS_TARGET_ARGS[@]}" s3 sync \
    "${WEBSITE_DIR}/dist/" \
    "s3://${SITE_BUCKET_NAME}/" \
    --delete \
    --cache-control "public, max-age=300" \
    --only-show-errors

gum spin \
  --spinner dot \
  --title "Setting long cache headers on hashed assets" \
  --show-output \
  -- aws "${AWS_TARGET_ARGS[@]}" s3 cp \
    "${WEBSITE_DIR}/dist/_astro/" \
    "s3://${SITE_BUCKET_NAME}/_astro/" \
    --recursive \
    --cache-control "public, max-age=31536000, immutable" \
    --only-show-errors

# Agent-facing files: the CLI's MIME guess has no charset (and may not know .md).
gum spin \
  --spinner dot \
  --title "Setting content types on Markdown and text files" \
  --show-output \
  -- aws "${AWS_TARGET_ARGS[@]}" s3 cp \
    "${WEBSITE_DIR}/dist/" \
    "s3://${SITE_BUCKET_NAME}/" \
    --recursive --exclude "*" --include "*.md" \
    --content-type "text/markdown; charset=utf-8" \
    --cache-control "public, max-age=300" \
    --only-show-errors

gum spin \
  --spinner dot \
  --title "Setting content types on text files" \
  --show-output \
  -- aws "${AWS_TARGET_ARGS[@]}" s3 cp \
    "${WEBSITE_DIR}/dist/" \
    "s3://${SITE_BUCKET_NAME}/" \
    --recursive --exclude "*" --include "*.txt" \
    --content-type "text/plain; charset=utf-8" \
    --cache-control "public, max-age=300" \
    --only-show-errors

gum style --foreground 245 "Creating a CloudFront invalidation..."
INVALIDATION_ID="$(
  aws "${AWS_TARGET_ARGS[@]}" cloudfront create-invalidation \
    --distribution-id "${DISTRIBUTION_ID}" \
    --paths "/*" \
    --query 'Invalidation.Id' \
    --output text
)"

if [[ "${WAIT_FOR_INVALIDATION}" == "true" ]]; then
  gum spin \
    --spinner dot \
    --title "Waiting for invalidation ${INVALIDATION_ID}" \
    -- aws "${AWS_TARGET_ARGS[@]}" cloudfront wait invalidation-completed \
      --distribution-id "${DISTRIBUTION_ID}" \
      --id "${INVALIDATION_ID}"
  gum style --bold --foreground 42 \
    "Website published and CloudFront invalidation ${INVALIDATION_ID} completed."
else
  gum style --bold --foreground 42 \
    "Website published; CloudFront invalidation ${INVALIDATION_ID} is in progress."
fi
