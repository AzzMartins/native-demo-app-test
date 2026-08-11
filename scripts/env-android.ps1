$sdkRoot = Join-Path $env:LOCALAPPDATA 'Android\Sdk'
$javaHome = 'C:\Program Files\Android\Android Studio\jbr'

if (-not (Test-Path $sdkRoot)) {
    throw "Android SDK not found at $sdkRoot. Run scripts/setup-android-sdk.ps1 or install Android Studio."
}

if (-not (Test-Path (Join-Path $javaHome 'bin\java.exe'))) {
    throw "Java not found at $javaHome. Install JDK 11+ or Android Studio."
}

$env:ANDROID_HOME = $sdkRoot
$env:ANDROID_SDK_ROOT = $sdkRoot
$env:JAVA_HOME = $javaHome
$env:Path = @(
    (Join-Path $sdkRoot 'platform-tools'),
    (Join-Path $sdkRoot 'emulator'),
    (Join-Path $sdkRoot 'cmdline-tools\latest\bin'),
    (Join-Path $javaHome 'bin'),
    $env:Path
) -join ';'

Write-Host "ANDROID_HOME=$env:ANDROID_HOME"
Write-Host "JAVA_HOME=$env:JAVA_HOME"
