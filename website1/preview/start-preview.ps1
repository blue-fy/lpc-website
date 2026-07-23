$python = "C:\Users\owner\.cache\codex-runtimes\codex-primary-runtime\dependencies\python\python.exe"
$root = "C:\Projects\LPC-Website"
$port = 4173
$pidFile = "C:\Projects\LPC-Website\preview\.preview-server.pid"

$existing = Get-NetTCPConnection -State Listen -LocalPort $port -ErrorAction SilentlyContinue
if ($existing) {
  Write-Host "Preview already running on http://127.0.0.1:$port/preview/"
  exit 0
}

$proc = Start-Process -FilePath $python -ArgumentList "-m","http.server",$port -WorkingDirectory $root -WindowStyle Hidden -PassThru
$proc.Id | Set-Content $pidFile
Write-Host "Preview started: http://127.0.0.1:$port/preview/"
