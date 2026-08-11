$ErrorActionPreference = 'Stop'

$sdkRoot = Join-Path $env:LOCALAPPDATA 'Android\Sdk'
$cmdlineToolsDir = Join-Path $sdkRoot 'cmdline-tools\latest'
$sdkmanager = Join-Path $cmdlineToolsDir 'bin\sdkmanager.bat'
$avdmanager = Join-Path $cmdlineToolsDir 'bin\avdmanager.bat'
$zipPath = Join-Path $sdkRoot 'android-cmdline-tools.zip'
$cmdlineToolsUrl = 'https://dl.google.com/android/repository/commandlinetools-win-11076708_latest.zip'
$avdName = 'Pixel_8_API_35'
$systemImage = 'system-images;android-35;google_apis;x86_64'

New-Item -ItemType Directory -Force -Path $sdkRoot | Out-Null

if (-not (Test-Path $sdkmanager)) {
    if (-not (Test-Path $zipPath)) {
        Write-Host 'Downloading Android command-line tools...'
        Invoke-WebRequest -Uri $cmdlineToolsUrl -OutFile $zipPath
    } else {
        Write-Host "Reusing existing zip at $zipPath"
    }

    $tempExtract = Join-Path $sdkRoot 'cmdline-tools-extract'
    if (Test-Path $tempExtract) {
        Remove-Item $tempExtract -Recurse -Force
    }
    Write-Host 'Extracting command-line tools...'
    Expand-Archive -Path $zipPath -DestinationPath $tempExtract -Force
    New-Item -ItemType Directory -Force -Path (Split-Path $cmdlineToolsDir) | Out-Null
    if (Test-Path $cmdlineToolsDir) {
        Remove-Item $cmdlineToolsDir -Recurse -Force
    }
    Move-Item (Join-Path $tempExtract 'cmdline-tools') $cmdlineToolsDir
}

$env:ANDROID_HOME = $sdkRoot
$env:ANDROID_SDK_ROOT = $sdkRoot
$env:Path = "$sdkRoot\platform-tools;$sdkRoot\emulator;$cmdlineToolsDir\bin;" + $env:Path

Write-Host 'Accepting SDK licenses...'
$licenseInput = ('y' + [Environment]::NewLine) * 100
$licenseInput | & $sdkmanager --licenses

Write-Host 'Installing SDK packages (this may take 10-20 minutes)...'
& $sdkmanager --install `
    'platform-tools' `
    'emulator' `
    'platforms;android-35' `
    'build-tools;35.0.0' `
    $systemImage

Write-Host 'Creating Android Virtual Device...'
$existingAvds = & $avdmanager list avd 2>$null
if ($existingAvds -notmatch $avdName) {
    echo 'no' | & $avdmanager create avd -n $avdName -k $systemImage -d pixel_8 --force
}

Write-Host "SDK ready at $sdkRoot"
Write-Host "AVD name: $avdName"
