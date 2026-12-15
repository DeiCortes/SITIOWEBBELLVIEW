# Converts the downloaded originals listed in map.json into public/images (JPG, max 2400 px, no EXIF).
# Usage (from the project root):
#   node scripts/media-import/crawl.mjs    <tmp>/crawl.json
#   node scripts/media-import/download.mjs <tmp>/crawl.json <tmp>/files      # <tmp>/files must be empty
#   powershell -File scripts/media-import/convert.ps1 -Files <tmp>/files
# Requires ffmpeg on PATH. Edit map.json to change which photo goes where.
param([Parameter(Mandatory = $true)][string]$Files)

$root = Resolve-Path "$PSScriptRoot\..\.."
$map = Get-Content -Raw "$PSScriptRoot\map.json" | ConvertFrom-Json
$vf = "scale='if(gte(iw,ih),min(2400,iw),-2)':'if(gte(iw,ih),-2,min(2400,ih))':flags=lanczos,format=yuvj420p"

foreach ($m in $map) {
  $src = Join-Path $Files $m[0]
  $dst = Join-Path "$root\public\images" $m[1]
  New-Item -ItemType Directory -Force (Split-Path $dst) | Out-Null
  & ffmpeg -v error -y -i $src -vf $vf -frames:v 1 -q:v 3 -map_metadata -1 $dst
  if (Test-Path $dst) { "{0}  {1} KB" -f $m[1], [math]::Round((Get-Item $dst).Length / 1KB) } else { "FAIL $($m[1])" }
}
