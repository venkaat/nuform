param(
  [switch]$DeleteSources,
  [int]$Quality = 82,
  [int]$MaxDimension = 1400
)

$ErrorActionPreference = "Stop"

if (-not (Get-Command "magick" -ErrorAction SilentlyContinue)) {
  Write-Error "ImageMagick ('magick') is required. Install ImageMagick 7+ and ensure it is on PATH."
  exit 1
}

$imagesRoot = Join-Path (Get-Location) "public\images"
if (-not (Test-Path $imagesRoot)) {
  Write-Error "Directory not found: $imagesRoot"
  exit 1
}

$beforeBytes = (Get-ChildItem -Path $imagesRoot -Recurse -File | Measure-Object -Property Length -Sum).Sum
$protectedNames = @("logo.png", "logo_light.png")
$targetExts = @(".jpg", ".jpeg", ".heic", ".png")

$candidates = Get-ChildItem -Path $imagesRoot -Recurse -File | Where-Object {
  $extLower = $_.Extension.ToLowerInvariant()
  ($targetExts -contains $extLower) -and
  ($_.DirectoryName -notlike "*\favicon*") -and
  ($protectedNames -notcontains $_.Name)
}

$converted = 0
$deleted = 0

foreach ($file in $candidates) {
  $webpPath = [System.IO.Path]::ChangeExtension($file.FullName, ".webp")

  # Convert only if the target .webp does not already exist
  if (-not (Test-Path $webpPath)) {
    & magick $file.FullName -auto-orient -strip -resize "${MaxDimension}x${MaxDimension}>" -quality $Quality $webpPath
    if ($LASTEXITCODE -ne 0) {
      Write-Warning "Failed converting: $($file.FullName)"
      continue
    }
    $converted++
  }

  if ($DeleteSources -and (Test-Path $webpPath)) {
    Remove-Item -LiteralPath $file.FullName -Force
    $deleted++
  }
}

$afterBytes = (Get-ChildItem -Path $imagesRoot -Recurse -File | Measure-Object -Property Length -Sum).Sum
$beforeMB = [math]::Round($beforeBytes / 1MB, 2)
$afterMB = [math]::Round($afterBytes / 1MB, 2)
$savedPct = if ($beforeBytes -gt 0) { [math]::Round((($beforeBytes - $afterBytes) / $beforeBytes) * 100, 1) } else { 0 }

Write-Output "CONVERTED=$converted DELETED_SOURCES=$deleted BEFORE_MB=$beforeMB AFTER_MB=$afterMB SAVED_PCT=$savedPct%"
