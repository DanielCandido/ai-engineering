$ErrorActionPreference = "Stop"
Push-Location (Join-Path $PSScriptRoot "..")
try { node scripts/validate.mjs; if ($LASTEXITCODE -ne 0) { throw "Validation failed" }; Write-Host "See docs/getting-started.md" } finally { Pop-Location }
