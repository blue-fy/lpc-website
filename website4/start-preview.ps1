$root = "C:\Projects\LPC-Website\website4\site"
$port = 4173
$pidFile = "C:\Projects\LPC-Website\website4\.preview-server.pid"

$existing = Get-NetTCPConnection -State Listen -LocalPort $port -ErrorAction SilentlyContinue
if ($existing) {
  Stop-Process -Id $existing.OwningProcess -Force -ErrorAction SilentlyContinue
  Start-Sleep -Milliseconds 500
}

$proc = Start-Process -FilePath "node" -ArgumentList "preview-server.mjs" -WorkingDirectory $root -WindowStyle Hidden -PassThru
$proc.Id | Set-Content $pidFile
Write-Host "Preview started: http://127.0.0.1:$port/"
