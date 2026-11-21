param(
    [int]$Port = 3000
)

$root = $PSScriptRoot
if (-not $root) { $root = (Get-Location).Path }

$listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, $Port)

$mimeTypes = @{
    ".html" = "text/html; charset=utf-8"
    ".htm"  = "text/html; charset=utf-8"
    ".css"  = "text/css; charset=utf-8"
    ".js"   = "application/javascript; charset=utf-8"
    ".json" = "application/json; charset=utf-8"
    ".png"  = "image/png"
    ".jpg"  = "image/jpeg"
    ".jpeg" = "image/jpeg"
    ".svg"  = "image/svg+xml"
    ".ico"  = "image/x-icon"
    ".webp" = "image/webp"
    ".woff" = "font/woff"
    ".woff2"= "font/woff2"
}

try {
    $listener.Start()
    Write-Host "==========================================================" -ForegroundColor Cyan
    Write-Host " ASNEL Logistiek Local Dev Server" -ForegroundColor Yellow
    Write-Host " Server running at: http://localhost:$Port/" -ForegroundColor Green
    Write-Host " Serving files from: $root" -ForegroundColor Gray
    Write-Host "==========================================================" -ForegroundColor Cyan

    while ($true) {
        $client = $listener.AcceptTcpClient()
        $stream = $client.GetStream()
        $reader = [System.IO.StreamReader]::new($stream, [System.Text.Encoding]::ASCII)
        $writer = [System.IO.BinaryWriter]::new($stream)

        $requestLine = $reader.ReadLine()
        if (-not $requestLine) {
            $client.Close()
            continue
        }

        # Read remaining headers
        while (-not [string]::IsNullOrEmpty($reader.ReadLine())) {}

        $parts = $requestLine.Split(' ')
        if ($parts.Length -lt 2) {
            $client.Close()
            continue
        }

        $rawPath = $parts[1].Split('?')[0].TrimStart('/')
        if ([string]::IsNullOrWhiteSpace($rawPath)) {
            $rawPath = "index.html"
        }

        # Security check: resolve full path and ensure it's within root
        $safePath = [System.IO.Path]::GetFullPath([System.IO.Path]::Combine($root, $rawPath))
        if (-not $safePath.StartsWith($root, [System.StringComparison]::OrdinalIgnoreCase)) {
            $msg = [System.Text.Encoding]::UTF8.GetBytes("HTTP/1.1 403 Forbidden`r`nContent-Length: 13`r`n`r`n403 Forbidden")
            $writer.Write($msg)
            $writer.Flush()
            $client.Close()
            continue
        }

        if (Test-Path $safePath -PathType Leaf) {
            $ext = [System.IO.Path]::GetExtension($safePath).ToLowerInvariant()
            $mime = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { "application/octet-stream" }
            $bytes = [System.IO.File]::ReadAllBytes($safePath)

            $headerText = "HTTP/1.1 200 OK`r`n" +
                          "Content-Type: $mime`r`n" +
                          "Content-Length: $($bytes.Length)`r`n" +
                          "Access-Control-Allow-Origin: *`r`n" +
                          "Cache-Control: no-cache, no-store, must-revalidate`r`n" +
                          "Connection: close`r`n`r`n"
            $headerBytes = [System.Text.Encoding]::ASCII.GetBytes($headerText)

            $writer.Write($headerBytes)
            $writer.Write($bytes)
            $writer.Flush()
        } else {
            $notFoundBody = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found: $rawPath")
            $headerText = "HTTP/1.1 404 Not Found`r`n" +
                          "Content-Type: text/plain; charset=utf-8`r`n" +
                          "Content-Length: $($notFoundBody.Length)`r`n" +
                          "Connection: close`r`n`r`n"
            $headerBytes = [System.Text.Encoding]::ASCII.GetBytes($headerText)

            $writer.Write($headerBytes)
            $writer.Write($notFoundBody)
            $writer.Flush()
        }

        $client.Close()
    }
}
finally {
    $listener.Stop()
}
