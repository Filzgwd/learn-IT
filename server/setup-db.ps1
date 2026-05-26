# Setup database untuk informatika-learning
# Jalankan dari folder server:  .\setup-db.ps1

$ErrorActionPreference = "Stop"
$pgBin = "C:\Program Files\PostgreSQL\18\bin"
$psql = Join-Path $pgBin "psql.exe"
$createdb = Join-Path $pgBin "createdb.exe"
$dbName = "learnit"
$envFile = Join-Path $PSScriptRoot ".env"

if (-not (Test-Path $psql)) {
    Write-Host "PostgreSQL tidak ditemukan di $pgBin" -ForegroundColor Red
    Write-Host "Install PostgreSQL atau sesuaikan path di script ini."
    exit 1
}

Write-Host ""
Write-Host "=== Setup Database Informatika Learning ===" -ForegroundColor Cyan
Write-Host "Masukkan password user PostgreSQL 'postgres'"
Write-Host "(password saat install PostgreSQL / yang dipakai login pgAdmin)"
Write-Host ""

$secure = Read-Host "Password postgres" -AsSecureString
$bstr = [System.Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
$plainPassword = [System.Runtime.InteropServices.Marshal]::PtrToStringAuto($bstr)
[System.Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr)

if ([string]::IsNullOrWhiteSpace($plainPassword)) {
    Write-Host "Password tidak boleh kosong." -ForegroundColor Red
    exit 1
}

$env:PGPASSWORD = $plainPassword

Write-Host ""
Write-Host "[1/4] Menguji koneksi ke PostgreSQL..." -ForegroundColor Yellow
& $psql -U postgres -h localhost -p 5432 -d postgres -c "SELECT version();" 2>&1 | Out-Null
if ($LASTEXITCODE -ne 0) {
    Write-Host "Gagal login. Password salah atau PostgreSQL tidak jalan." -ForegroundColor Red
    exit 1
}
Write-Host "OK - koneksi berhasil." -ForegroundColor Green

Write-Host ""
Write-Host "[2/4] Membuat database '$dbName' (jika belum ada)..." -ForegroundColor Yellow
$exists = & $psql -U postgres -h localhost -p 5432 -d postgres -tAc "SELECT 1 FROM pg_database WHERE datname='$dbName'"
if ($exists -ne "1") {
    & $createdb -U postgres -h localhost -p 5432 $dbName
    if ($LASTEXITCODE -ne 0) {
        Write-Host "Gagal membuat database." -ForegroundColor Red
        exit 1
    }
    Write-Host "Database '$dbName' dibuat." -ForegroundColor Green
} else {
    Write-Host "Database '$dbName' sudah ada." -ForegroundColor Green
}

Write-Host ""
Write-Host "[3/4] Menyimpan konfigurasi ke .env ..." -ForegroundColor Yellow
$encodedPass = [uri]::EscapeDataString($plainPassword)
$databaseUrl = "postgresql://postgres:${encodedPass}@localhost:5432/${dbName}"

$envContent = @"
PORT=5000
NODE_ENV=development
JWT_SECRET=your_jwt_secret_key_change_in_production
JWT_EXPIRE=7d
DATABASE_URL=$databaseUrl
"@

Set-Content -Path $envFile -Value $envContent -Encoding UTF8
Write-Host "File .env diperbarui." -ForegroundColor Green

Write-Host ""
Write-Host "[4/4] Membuat tabel (npm run db:init)..." -ForegroundColor Yellow
Push-Location $PSScriptRoot
try {
    if (-not (Test-Path "node_modules\pg")) {
        Write-Host "Menginstall dependencies..."
        npm install --silent 2>&1 | Out-Null
    }
    npm run db:init
    if ($LASTEXITCODE -ne 0) {
        exit 1
    }
} finally {
    Pop-Location
    Remove-Item Env:PGPASSWORD -ErrorAction SilentlyContinue
}

Write-Host ""
Write-Host "=== SELESAI ===" -ForegroundColor Green
Write-Host "Jalankan server:  npm run dev"
Write-Host "Admin default:    admin@informatika.com / admin123"
Write-Host ""
