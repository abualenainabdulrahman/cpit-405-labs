param(
    [Parameter(Mandatory)]
    [ValidateRange(1, 12)]
    [int]$Lab,
    [ValidateRange(1, 65535)]
    [int]$Port
)
$ErrorActionPreference = 'Stop'
if (-not $Port) { $Port = 5499 + $Lab }
$folder = Join-Path $PSScriptRoot ('lab-{0:D2}' -f $Lab)
$url = "http://127.0.0.1:$Port/"
if (!(Test-Path -LiteralPath $folder)) {
    $folder = Join-Path $PSScriptRoot ('docs/lab-{0:D2}' -f $Lab)
}
Push-Location -LiteralPath $folder
try {
    if ($Lab -in 8, 9) {
        if (-not (Get-Command npm.cmd -ErrorAction SilentlyContinue)) {
            throw 'Install Node.js 22 or later to run this lab.'
        }
        if (-not (Test-Path -LiteralPath 'node_modules')) {
            npm.cmd ci
            if ($LASTEXITCODE) { throw 'npm ci failed.' }
        }
        $previousPort = $env:PORT
        $env:PORT = $Port
        try {
            Write-Host "Open $url"
            npm.cmd run dev
            if ($LASTEXITCODE) { throw 'The React lab stopped with an error.' }
        } finally {
            $env:PORT = $previousPort
        }
    } else {
        $php = Get-Command php.exe -ErrorAction SilentlyContinue
        if (-not $php) {
            $portable = Join-Path $PSScriptRoot '../../work/php/php.exe'
            if (Test-Path -LiteralPath $portable) { $php = Get-Item -LiteralPath $portable }
        }
        if (-not $php) { throw 'Install PHP 8 and add php.exe to PATH, or use your existing web server.' }
        $phpPath = if ($php.Path) { $php.Path } else { $php.FullName }
        $extensions = Join-Path (Split-Path -Parent $phpPath) 'ext'
        $phpOptions = @()
        if ($Lab -eq 10 -and (Test-Path -LiteralPath (Join-Path $extensions 'php_pdo_mysql.dll'))) {
            $phpOptions = @('-d', "extension_dir=$extensions", '-d', 'extension=pdo_mysql')
        }
        Write-Host "Open $url"
        & $phpPath @phpOptions -S "127.0.0.1:$Port"
        if ($LASTEXITCODE) { throw 'The PHP web server stopped with an error.' }
    }
} finally {
    Pop-Location
}
