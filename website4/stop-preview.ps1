$pidFile = "C:\Projects\LPC-Website\website4\.preview-server.pid"

if (Test-Path $pidFile) {
  $serverPid = Get-Content $pidFile
  if ($serverPid) {
    Stop-Process -Id $serverPid -Force -ErrorAction SilentlyContinue
  }
  Remove-Item $pidFile -Force -ErrorAction SilentlyContinue
}

Write-Host "Preview stopped."
