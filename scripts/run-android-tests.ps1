param(
    [Parameter(ValueFromRemainingArguments = $true)]
    [string[]]$Args
)

$ErrorActionPreference = 'Stop'
. (Join-Path $PSScriptRoot 'env-android.ps1')

$wdioArgs = @('run', 'config/wdio.android.conf.js') + $Args
& npx wdio @wdioArgs
exit $LASTEXITCODE
