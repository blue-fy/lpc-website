param(
    [string]$ThemePath = "C:\Projects\LPC-Website\theme\lpc-block-theme",
    [string]$OutputZip = "C:\Projects\LPC-Website\theme\lpc-block-theme.zip"
)

if (Test-Path $OutputZip) {
    Remove-Item -LiteralPath $OutputZip -Force
}

Compress-Archive -Path $ThemePath -DestinationPath $OutputZip -Force
Write-Output "Created $OutputZip"

