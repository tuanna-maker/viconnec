# =========================================================================
# VICONNEC - Rapid DEV Deployment Script (Refactored from Taseco style)
# Usage (PowerShell): .\scripts\deploy.ps1
#
# Flow: Build -> Save .tar -> SCP artifacts -> SSH load -> docker compose up
# =========================================================================

$SERVER_IP = "14.225.217.232"
$SERVER_USER = "root"
$REMOTE_PATH = "/root/deloyment_production/viconnec"

$ErrorActionPreference = "Stop"

function Invoke-CheckedCommand {
	param(
		[Parameter(Mandatory = $true)]
		[string]$Description,
		[Parameter(Mandatory = $true)]
		[scriptblock]$Action
	)

	& $Action
	if ($LASTEXITCODE -ne 0) {
		throw "$Description failed with exit code $LASTEXITCODE"
	}
}

function Escape-BashSingleQuoted {
	param([Parameter(Mandatory = $true)][string]$Text)
	# Safely wrap arbitrary text into a single-quoted bash string.
	# In bash: to include a single quote inside single quotes: '\''
	return ($Text -replace "'", "'\\''")
}

$envFile = ".env"
$composeProd = "docker-compose.prod.yml"
$webTar = "viconnec-web.tar"
$dockerfile = "Dockerfile"

Write-Host "`n[0/5] Preflight checks..." -ForegroundColor Cyan
if (!(Test-Path $envFile)) { throw "Missing $envFile. Create it from .env.example." }
if (!(Test-Path $composeProd)) { throw "Missing $composeProd." }
if (!(Test-Path $dockerfile)) { throw "Missing $dockerfile." }

# Extract build-args from env file
$viteUrl = (Select-String -Path $envFile -Pattern "VITE_SUPABASE_URL=(.*)").Matches.Groups[1].Value.Trim().Trim('"').Trim("'")
$viteKey = (Select-String -Path $envFile -Pattern "VITE_SUPABASE_PUBLISHABLE_KEY=(.*)").Matches.Groups[1].Value.Trim().Trim('"').Trim("'")
$webImage = (Select-String -Path $envFile -Pattern "DOCKER_IMAGE=(.*)").Matches.Groups[1].Value.Trim().Trim('"').Trim("'")

if ([string]::IsNullOrWhiteSpace($webImage)) { $webImage = "viconnec-web:latest" }

Write-Host "`n[1/5] Building Docker Image ($webImage)..." -ForegroundColor Cyan
Invoke-CheckedCommand -Description "Web image build" -Action {
	docker build -t $webImage . `
		--build-arg "VITE_SUPABASE_URL=$viteUrl" `
		--build-arg "VITE_SUPABASE_PUBLISHABLE_KEY=$viteKey"
}

Write-Host "`n[2/5] Archiving Image to .tar..." -ForegroundColor Cyan
Invoke-CheckedCommand -Description "Archive web image" -Action {
	docker save -o $webTar $webImage
}

Write-Host "`n[3/5] Pushing to Server ($SERVER_IP)..." -ForegroundColor Cyan
Write-Host "Please enter server password when prompted (or use SSH key)." -ForegroundColor Yellow
Invoke-CheckedCommand -Description "Create remote folder" -Action {
	ssh "${SERVER_USER}@${SERVER_IP}" "mkdir -p $REMOTE_PATH/backups"
}
Invoke-CheckedCommand -Description "Upload deployment artifacts" -Action {
	# Combined scp to minimize password prompts
	scp $webTar $envFile $composeProd "${SERVER_USER}@${SERVER_IP}:$REMOTE_PATH/"
}

Write-Host "`n[4/5] Deploying on Server..." -ForegroundColor Cyan
$REMOTE_SCRIPT = @'
set -e
cd __REMOTE_PATH__
test -f __WEB_TAR__
test -f __ENV_FILE__
test -f __COMPOSE_FILE__
ts=$(date +%F-%H%M%S)
mkdir -p backups
# Backup existing files
if [ -f .env ]; then cp -f .env "backups/.env.bak.${ts}"; fi
if [ -f docker-compose.yml ]; then cp -f docker-compose.yml "backups/docker-compose.yml.bak.${ts}"; fi
# Apply new files (skip mv if source and dest are the same)
if [ "__ENV_FILE__" != ".env" ]; then mv -f __ENV_FILE__ .env; fi
if [ "__COMPOSE_FILE__" != "docker-compose.yml" ]; then mv -f __COMPOSE_FILE__ docker-compose.yml; fi
# Load and Up
docker load -i __WEB_TAR__
docker compose up -d --force-recreate
# Cleanup remote tar
rm -f __WEB_TAR__
'@

$REMOTE_SCRIPT = $REMOTE_SCRIPT `
	-Replace "__REMOTE_PATH__", $REMOTE_PATH `
	-Replace "__ENV_FILE__", $envFile `
	-Replace "__COMPOSE_FILE__", $composeProd `
	-Replace "__WEB_TAR__", $webTar

# Ensure LF-only script over SSH
$REMOTE_SCRIPT = $REMOTE_SCRIPT -Replace "`r", ""

$escaped = Escape-BashSingleQuoted $REMOTE_SCRIPT
$REMOTE_CMD = "bash -lc '$escaped'"

Invoke-CheckedCommand -Description "Remote deploy" -Action {
	ssh "${SERVER_USER}@${SERVER_IP}" $REMOTE_CMD
}

Write-Host "`n[5/5] Cleaning up local files..." -ForegroundColor Cyan
Remove-Item $webTar -ErrorAction SilentlyContinue

# Extract port for final message
$displayPort = (Select-String -Path $envFile -Pattern "PROD_WEB_PORT=(.*)").Matches.Groups[1].Value.Trim().Trim('"').Trim("'")
if ([string]::IsNullOrWhiteSpace($displayPort)) { $displayPort = "8081" }

Write-Host "=======================================================" -ForegroundColor Green
Write-Host " DEPLOYMENT SUCCESSFUL! " -ForegroundColor Green
Write-Host " Web URL: http://${SERVER_IP}:${displayPort}/ " -ForegroundColor Green
Write-Host "=======================================================" -ForegroundColor Green
