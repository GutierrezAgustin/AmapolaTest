$ErrorActionPreference = 'Stop'

$projectRoot = Split-Path -Parent $PSScriptRoot
$buildSource = Join-Path $projectRoot 'dist/catalogo/browser'
$docsPath = Join-Path $projectRoot 'docs'

if (-not (Test-Path $buildSource)) {
  throw "No se encontro la salida del build en '$buildSource'. Ejecuta primero el build."
}

if (Test-Path $docsPath) {
  Remove-Item $docsPath -Recurse -Force
}

New-Item -ItemType Directory -Path $docsPath | Out-Null
Copy-Item (Join-Path $buildSource '*') $docsPath -Recurse -Force
New-Item -ItemType File -Path (Join-Path $docsPath '.nojekyll') -Force | Out-Null
