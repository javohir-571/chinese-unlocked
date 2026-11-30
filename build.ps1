# Builds index.html from the files in src/ (order: src/parts.txt). Free, no install needed.
# Usage:  powershell -NoProfile -ExecutionPolicy Bypass -File build.ps1
$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$list = Get-Content -Encoding UTF8 (Join-Path $root 'src\parts.txt') | Where-Object { $_ -and -not $_.StartsWith('#') }
$out = New-Object System.IO.MemoryStream
foreach ($p in $list) {
  $f = Join-Path $root ('src\' + $p.Trim())
  if (-not (Test-Path $f)) { throw "Missing part: $p" }
  $b = [IO.File]::ReadAllBytes($f); $out.Write($b, 0, $b.Length)
}
[IO.File]::WriteAllBytes((Join-Path $root 'index.html'), $out.ToArray())
Write-Host ("Built index.html from {0} parts ({1:N0} bytes)" -f $list.Count, $out.Length)
