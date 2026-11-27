$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression.FileSystem
Add-Type -AssemblyName System.Drawing

$root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$dossierZipPath = Join-Path $root 'DOSSIER COYA-20261126T155326Z-1-001.zip'
$siteZipPath = Join-Path $root 'site coya-20261126T155322Z-1-001.zip'
$outDir = Join-Path $root 'src\assets\coya'
New-Item -ItemType Directory -Force -Path $outDir | Out-Null

$dossierZip = [System.IO.Compression.ZipFile]::OpenRead($dossierZipPath)
$siteZip = [System.IO.Compression.ZipFile]::OpenRead($siteZipPath)

function Get-ZipBitmap($zip, $entryName) {
  $entry = $zip.GetEntry($entryName)
  if (-not $entry) { throw "Missing zip entry: $entryName" }
  $stream = $entry.Open()
  $ms = New-Object System.IO.MemoryStream
  $stream.CopyTo($ms)
  $stream.Dispose()
  $ms.Position = 0
  $img = [System.Drawing.Image]::FromStream($ms)
  return @{ Image = $img; Stream = $ms }
}

function Save-ResizedPng($zip, $entryName, $outName, $maxWidth) {
  $loaded = Get-ZipBitmap $zip $entryName
  $img = $loaded.Image
  try {
    $ratio = [Math]::Min(1.0, $maxWidth / $img.Width)
    $w = [int][Math]::Round($img.Width * $ratio)
    $h = [int][Math]::Round($img.Height * $ratio)
    $bmp = New-Object System.Drawing.Bitmap($w, $h, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.CompositingMode = [System.Drawing.Drawing2D.CompositingMode]::SourceCopy
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.DrawImage($img, 0, 0, $w, $h)
    $outPath = Join-Path $outDir $outName
    $bmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $g.Dispose()
    $bmp.Dispose()
  } finally {
    $img.Dispose()
    $loaded.Stream.Dispose()
  }
}

function Save-ResizedJpeg($zip, $entryName, $outName, $maxWidth, [long]$quality = 88) {
  $loaded = Get-ZipBitmap $zip $entryName
  $img = $loaded.Image
  try {
    $ratio = [Math]::Min(1.0, $maxWidth / $img.Width)
    $w = [int][Math]::Round($img.Width * $ratio)
    $h = [int][Math]::Round($img.Height * $ratio)
    $bmp = New-Object System.Drawing.Bitmap($w, $h)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.Clear([System.Drawing.Color]::FromArgb(250, 248, 244))
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.DrawImage($img, 0, 0, $w, $h)

    $jpegCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' } | Select-Object -First 1
    $encParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
    $encParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, $quality)

    $outPath = Join-Path $outDir $outName
    $bmp.Save($outPath, $jpegCodec, $encParams)
    $g.Dispose()
    $bmp.Dispose()
  } finally {
    $img.Dispose()
    $loaded.Stream.Dispose()
  }
}

function Save-LaitBackDetail($zip, $entryName, $outName) {
  $loaded = Get-ZipBitmap $zip $entryName
  $img = $loaded.Image
  try {
    # Crop the back 350 gr bottle on the right half of site coya/lait.png cleanly
    $cropX = [int]([Math]::Round($img.Width * 0.44))
    $cropY = [int]([Math]::Round($img.Height * 0.11))
    $cropW = [int]([Math]::Round($img.Width * 0.40))
    $cropH = [int]([Math]::Round($img.Height * 0.78))
    $targetW = 800
    $targetH = [int]([Math]::Round($cropH * ($targetW / $cropW)))

    $bmp = New-Object System.Drawing.Bitmap($targetW, $targetH, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.CompositingMode = [System.Drawing.Drawing2D.CompositingMode]::SourceCopy
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $srcRect = New-Object System.Drawing.Rectangle($cropX, $cropY, $cropW, $cropH)
    $dstRect = New-Object System.Drawing.Rectangle(0, 0, $targetW, $targetH)
    $g.DrawImage($img, $dstRect, $srcRect, [System.Drawing.GraphicsUnit]::Pixel)

    $outPath = Join-Path $outDir $outName
    $bmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $g.Dispose()
    $bmp.Dispose()
  } finally {
    $img.Dispose()
    $loaded.Stream.Dispose()
  }
}

try {
  Save-ResizedPng  $siteZip    'site coya/logo.png'                                    'logo.png'              560
  Save-ResizedPng  $dossierZip 'DOSSIER COYA/100 ml.png'                               'pattern-botanical.png' 900
  Save-ResizedPng  $siteZip    'site coya/mockup.png'                                  'creme-front.png'       1000
  Save-ResizedPng  $siteZip    'site coya/creme.png'                                   'creme-open.png'        1000
  Save-ResizedJpeg $dossierZip 'DOSSIER COYA/3333333333.png'                           'creme-texture.jpg'     1100 88
  Save-ResizedJpeg $dossierZip 'DOSSIER COYA/4444444.png'                              'creme-lid.jpg'         1100 88
  Save-ResizedJpeg $dossierZip 'DOSSIER COYA/55555555555.png'                          'creme-duo.jpg'         1100 88
  Save-ResizedJpeg $dossierZip 'DOSSIER COYA/22222222222222.png'                       'creme-stack.jpg'       1100 88
  Save-ResizedJpeg $dossierZip 'DOSSIER COYA/La nature sur votre peau (2).png'         'creme-label-back.jpg'  1200 88
  Save-ResizedPng  $siteZip    'site coya/lait.png'                                    'lait-duo.png'          1000
  Save-LaitBackDetail $siteZip 'site coya/lait.png'                                    'lait-detail.png'
  Save-ResizedPng  $siteZip    'site coya/lotion.png'                                  'lotion-studio.png'     1000
  Save-ResizedJpeg $dossierZip 'DOSSIER COYA/7777777777.png'                           'lotion-open.jpg'       1100 88
  Save-ResizedJpeg $dossierZip 'DOSSIER COYA/8888888.png'                              'lotion-box.jpg'        1100 88
  Save-ResizedJpeg $dossierZip 'DOSSIER COYA/100 ml (1).png'                           'lotion-label.jpg'      1200 88
  Save-ResizedJpeg $dossierZip 'DOSSIER COYA/mockup.png'                               'campaign-banner.jpg'   1400 88
  Save-ResizedJpeg $dossierZip 'DOSSIER COYA/Free City Advertisement Billboard Mockup.png' 'campaign-billboard.jpg' 1400 88
} finally {
  $dossierZip.Dispose()
  $siteZip.Dispose()
}

Get-ChildItem $outDir | Select-Object Name, Length | Format-Table -AutoSize
