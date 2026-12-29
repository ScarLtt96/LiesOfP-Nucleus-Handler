$ErrorActionPreference = "Stop"
$dir = Split-Path -Parent $MyInvocation.MyCommand.Path
$csc = "C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe"

if (-not (Test-Path $csc)) {
    throw "No se encontro csc.exe en $csc. Verifica que .NET Framework 4.x este instalado."
}

foreach ($name in @("LopFocusPulse", "LopCoopLauncher")) {
    $cs = Join-Path $dir "$name.cs"
    $exe = Join-Path $dir "$name.exe"
    if (-not (Test-Path $cs)) { throw "No se encontro $cs" }
    Write-Host "Compilando $name.cs (sin consola / winexe)..." -ForegroundColor Cyan
    & $csc /nologo /target:winexe /optimize "/out:$exe" "$cs"
    if ($LASTEXITCODE -ne 0) {
        throw "Fallo la compilacion de $name.cs (codigo $LASTEXITCODE)"
    }
}

Write-Host "`nListo. Ejecutables generados en: $dir" -ForegroundColor Green
Get-ChildItem $dir -Filter "*.exe" | Select-Object Name, Length | Format-Table -AutoSize