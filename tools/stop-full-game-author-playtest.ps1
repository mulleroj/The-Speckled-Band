param([switch]$Quiet)

$ErrorActionPreference = 'Stop'
$pidFile = Join-Path $env:TEMP 'the-speckled-band-author-playtest.pid'

function Show-StopStatus([string]$message) {
    if ($Quiet) { return }
    Add-Type -AssemblyName System.Windows.Forms
    [void][System.Windows.Forms.MessageBox]::Show(
        $message,
        'The Baker Street Cases — author playtest',
        [System.Windows.Forms.MessageBoxButtons]::OK,
        [System.Windows.Forms.MessageBoxIcon]::Information
    )
}

if (-not (Test-Path -LiteralPath $pidFile)) {
    Show-StopStatus 'No server started by the full-game launcher is recorded. Close the browser tabs to finish your playtest.'
    exit 0
}

$pidRecord = $null
try { $pidRecord = Get-Content -LiteralPath $pidFile -Raw | ConvertFrom-Json } catch { }
if (-not $pidRecord -or -not [int]$pidRecord.processId -or -not $pidRecord.script) {
    Remove-Item -LiteralPath $pidFile -Force
    Show-StopStatus 'The saved server reference was invalid and has been cleared.'
    exit 0
}

$serverProcessId = [int]$pidRecord.processId
$serverScript = Join-Path (Resolve-Path (Join-Path $PSScriptRoot '..')).Path 'tools\serve.mjs'
$process = Get-Process -Id $serverProcessId -ErrorAction SilentlyContinue
$sameStart = $false
if ($process -and $pidRecord.processStartUtcTicks) {
    try { $sameStart = $process.StartTime.ToUniversalTime().Ticks -eq [long]$pidRecord.processStartUtcTicks } catch { }
}
if ($process -and $process.ProcessName -ieq 'node' -and
    $sameStart -and [string]$pidRecord.script -ieq $serverScript) {
    Stop-Process -Id $serverProcessId -ErrorAction Stop
    Remove-Item -LiteralPath $pidFile -Force -ErrorAction SilentlyContinue
    Show-StopStatus 'The local author playtest server has been stopped.'
    exit 0
}

Remove-Item -LiteralPath $pidFile -Force -ErrorAction SilentlyContinue
Show-StopStatus 'The recorded server process is no longer the project preview server. It was left untouched.'
exit 0
