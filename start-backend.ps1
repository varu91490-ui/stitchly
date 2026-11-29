Write-Host "==========================================" -ForegroundColor Cyan
Write-Host " Starting Stitchly Backend on http://127.0.0.1:8000" -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Cyan

Set-Location -Path "$PSScriptRoot\backend"
$env:PYTHONPATH = "$PSScriptRoot\backend"
uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
