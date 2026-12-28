# Sets the EasyPhysio mailbox password on Scalingo (variable SMTP_URL).
# Run by Philippe himself: the password is typed hidden, never shown, never saved on this computer.
# 1) tests the login at OVH  2) sends one test e-mail (if -TestTo)  3) saves on Scalingo and restarts the site.
param([string]$TestTo = "")
$root = Split-Path $PSScriptRoot -Parent
Write-Host ""
Write-Host "Mailbox: contact@easyphysio.fr (OVH / Zimbra)"
$secure = Read-Host "Type the mailbox password, then press Enter (it stays hidden)" -AsSecureString
$ptr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
$plain = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($ptr)
[Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ptr)
if (-not $plain) { Write-Host "Nothing typed. Nothing was changed."; exit 1 }
# Every character is written as %XX, so any symbol in the password works.
$code = -join ([Text.Encoding]::UTF8.GetBytes($plain) | ForEach-Object { '%{0:X2}' -f $_ })
$plain = $null
$env:SMTP_URL = "smtps://contact%40easyphysio.fr:$code@ssl0.ovh.net:465"
$env:MAIL_TEST_TO = $TestTo
try {
  Write-Host "Testing the mailbox..."
  node (Join-Path $root "scripts\tester-boite-mail.mjs")
  if ($LASTEXITCODE -ne 0) { Write-Host "Nothing was saved on Scalingo."; exit 1 }
  Write-Host "Saving on Scalingo..."
  # Output hidden on purpose: Scalingo repeats the value.
  scalingo --region osc-fr1 --app easyphysio env-set "SMTP_URL=$env:SMTP_URL" *> $null
  if ($LASTEXITCODE -ne 0) { Write-Host "Scalingo refused the change. Tell Claude."; exit 1 }
  scalingo --region osc-fr1 --app easyphysio restart *> $null
  if ($LASTEXITCODE -ne 0) { Write-Host "Saved, but the restart failed. Tell Claude."; exit 1 }
  Write-Host "DONE: saved on Scalingo, the site is restarting. Tell Claude: done"
} finally {
  $env:SMTP_URL = $null; $env:MAIL_TEST_TO = $null; $code = $null
}
