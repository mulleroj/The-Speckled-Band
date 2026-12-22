param([switch]$NoBrowser, [switch]$ChapterThreeProduction)

$ErrorActionPreference = 'Stop'

$projectRoot = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$pidFile = Join-Path $env:TEMP 'the-speckled-band-author-playtest.pid'
$serverScript = Join-Path $projectRoot 'tools\serve.mjs'
$startedProcess = $null

function Test-ProjectServer([int]$port) {
    try {
        $response = Invoke-WebRequest -Uri "http://127.0.0.1:$port/" -TimeoutSec 2 -UseBasicParsing
        return $response.StatusCode -eq 200 -and
            $response.Content.Contains('<script type="module" src="./src/main.js"></script>')
    } catch {
        return $false
    }
}

function Get-FreeLoopbackPort {
    $listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, 0)
    try {
        $listener.Start()
        return [int]$listener.LocalEndpoint.Port
    } finally {
        $listener.Stop()
    }
}

function Show-LaunchError([string]$message) {
    Add-Type -AssemblyName System.Windows.Forms
    [void][System.Windows.Forms.MessageBox]::Show(
        $message,
        'The Baker Street Cases — author playtest',
        [System.Windows.Forms.MessageBoxButtons]::OK,
        [System.Windows.Forms.MessageBoxIcon]::Error
    )
}

$node = Get-Command 'node.exe' -ErrorAction SilentlyContinue
if (-not $node) {
    Show-LaunchError 'Node.js was not found. Install the project prerequisite, then double-click this launcher again.'
    exit 1
}

$browserExecutable = $null
if ($ChapterThreeProduction -and -not $NoBrowser) {
    $browserCommand = Get-Command 'msedge.exe' -ErrorAction SilentlyContinue
    if (-not $browserCommand) { $browserCommand = Get-Command 'chrome.exe' -ErrorAction SilentlyContinue }
    if ($browserCommand) { $browserExecutable = $browserCommand.Source }
    if (-not $browserExecutable) {
        $browserCandidates = @(
            (Join-Path ${env:ProgramFiles(x86)} 'Microsoft\Edge\Application\msedge.exe'),
            (Join-Path $env:ProgramFiles 'Microsoft\Edge\Application\msedge.exe'),
            (Join-Path $env:LOCALAPPDATA 'Microsoft\Edge\Application\msedge.exe'),
            (Join-Path $env:ProgramFiles 'Google\Chrome\Application\chrome.exe'),
            (Join-Path ${env:ProgramFiles(x86)} 'Google\Chrome\Application\chrome.exe'),
            (Join-Path $env:LOCALAPPDATA 'Google\Chrome\Application\chrome.exe')
        )
        $browserExecutable = $browserCandidates | Where-Object { Test-Path -LiteralPath $_ } | Select-Object -First 1
    }
    if (-not $browserExecutable) {
        Show-LaunchError 'Microsoft Edge or Google Chrome was not found. Install one of these browsers, then double-click this launcher again.'
        exit 1
    }
}

if (Test-Path -LiteralPath $pidFile) {
    & (Join-Path $PSScriptRoot 'stop-full-game-author-playtest.ps1') -Quiet
}

$port = Get-FreeLoopbackPort
$ready = $false
for ($attempt = 0; -not $ready -and $attempt -lt 5; $attempt++) {
    if ($attempt -gt 0) { $port = Get-FreeLoopbackPort }
    $env:PORT = [string]$port
    $startedProcess = Start-Process `
        -FilePath $node.Source `
        -ArgumentList @('"' + $serverScript + '"', '--author-playtest') `
        -WorkingDirectory $projectRoot `
        -WindowStyle Hidden `
        -PassThru

    for ($wait = 0; $wait -lt 30; $wait++) {
        Start-Sleep -Milliseconds 500
        if (Test-ProjectServer $port) {
            $ready = $true
            $processStartTicks = (Get-Process -Id $startedProcess.Id).StartTime.ToUniversalTime().Ticks
            $pidRecord = @{ processId = $startedProcess.Id; processStartUtcTicks = $processStartTicks; port = $port; script = $serverScript } | ConvertTo-Json -Compress
            Set-Content -LiteralPath $pidFile -Value $pidRecord -Encoding UTF8
            break
        }
        if ($startedProcess.HasExited) { break }
    }

    if (-not $ready -and -not $startedProcess.HasExited) {
        Stop-Process -Id $startedProcess.Id -ErrorAction SilentlyContinue
    }
}

if (-not $ready) {
    Remove-Item -LiteralPath $pidFile -Force -ErrorAction SilentlyContinue
    Show-LaunchError 'The local server did not become ready. Check that Node.js 20 or later is installed, then try again.'
    exit 1
}

$gameUrl = if ($ChapterThreeProduction) { "http://127.0.0.1:$port/previews/m14.8-ch03-production/bootstrap.html" } else { "http://127.0.0.1:$port/?chapter=ch01&devPreview=ch03" }
$checklistUrl = if ($ChapterThreeProduction) { "http://127.0.0.1:$port/previews/m14.8-ch03-production/author-qa.html" } else { "http://127.0.0.1:$port/previews/m13.1-ch03-s01/author-playtest.html" }
if ($NoBrowser) {
    Write-Output $gameUrl
    exit 0
}
if ($ChapterThreeProduction) {
    $isolatedProfile = Join-Path $env:TEMP ('The-Speckled-Band-M14.8-' + [guid]::NewGuid().ToString('N'))
    [void](New-Item -ItemType Directory -Path $isolatedProfile)
    Start-Process -FilePath $browserExecutable -ArgumentList @('"--user-data-dir=' + $isolatedProfile + '"', '--no-first-run', '--new-window', $gameUrl)
    Start-Process -FilePath $browserExecutable -ArgumentList @('"--user-data-dir=' + $isolatedProfile + '"', '--no-first-run', $checklistUrl)
} else {
    Start-Process -FilePath $gameUrl
    Start-Process -FilePath $checklistUrl
}
exit 0
