# Tao tai khoan quan tri cho website tren Vercel.
# Chay trong thu muc du an:
#   powershell -ExecutionPolicy Bypass -File scripts\tao-admin-vercel.ps1
#
# Script se:
#   1. Dang nhap Vercel (mo trinh duyet neu chua dang nhap) va lien ket voi du an son-project-tht
#   2. Tu tao AUTH_SECRET ngau nhien, hoi email va mat khau quan tri (Enter = tu tao mat khau manh)
#   3. Khai bao AUTH_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD cho moi truong Production tren Vercel
# Mat khau chi hien tren man hinh cua ban, khong luu vao file nao trong du an.

$ErrorActionPreference = "Continue"
Set-Location (Split-Path $PSScriptRoot)
$project = "son-project-tht"

function New-RandomText([int]$bytes) {
  $b = New-Object byte[] $bytes
  [Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($b)
  return ([Convert]::ToBase64String($b)) -replace '[+/=]', ''
}

function Set-VercelEnv([string]$name, [string]$value) {
  # Xoa gia tri cu (neu co) roi them gia tri moi
  npx.cmd --yes vercel env rm $name production --yes *> $null
  $value | npx.cmd --yes vercel env add $name production
  if ($LASTEXITCODE -ne 0) { throw "Khong khai bao duoc $name tren Vercel." }
}

Write-Host ""
Write-Host "== Tao tai khoan quan tri cho website tren Vercel ==" -ForegroundColor Green

npx.cmd --yes vercel whoami *> $null
if ($LASTEXITCODE -ne 0) {
  Write-Host "Ban chua dang nhap Vercel. Trinh duyet se mo ra, hay dang nhap bang tai khoan Vercel cua ban."
  npx.cmd --yes vercel login
  if ($LASTEXITCODE -ne 0) { Write-Host "Dang nhap Vercel khong thanh cong." -ForegroundColor Red; exit 1 }
}

npx.cmd --yes vercel link --yes --project $project
if ($LASTEXITCODE -ne 0) { Write-Host "Khong lien ket duoc voi du an $project tren Vercel." -ForegroundColor Red; exit 1 }

$email = Read-Host "Email dang nhap quan tri (Enter = admin@thienhungthinh.vn)"
if ([string]::IsNullOrWhiteSpace($email)) { $email = "admin@thienhungthinh.vn" }
$email = $email.Trim().ToLower()

$password = Read-Host "Mat khau quan tri, it nhat 10 ky tu (Enter = tu tao mat khau manh)"
if ([string]::IsNullOrWhiteSpace($password)) { $password = "Tht-" + (New-RandomText 12) }
$password = $password.Trim()
if ($password.Length -lt 10) { Write-Host "Mat khau qua ngan, can it nhat 10 ky tu." -ForegroundColor Red; exit 1 }

try {
  Set-VercelEnv "AUTH_SECRET" (New-RandomText 36)
  Set-VercelEnv "ADMIN_EMAIL" $email
  Set-VercelEnv "ADMIN_PASSWORD" $password
} catch {
  Write-Host $_ -ForegroundColor Red
  exit 1
}

Write-Host ""
Write-Host "XONG. Thong tin dang nhap (hay luu lai ngay, script khong luu o dau ca):" -ForegroundColor Green
Write-Host "  Trang:     https://son-project-tht.vercel.app/admin/dang-nhap"
Write-Host "  Email:     $email"
Write-Host "  Mat khau:  $password"
Write-Host ""
Write-Host "Buoc cuoi: bao Claude 'da chay xong' de deploy lai website (hoac bam Redeploy tren Vercel)."
