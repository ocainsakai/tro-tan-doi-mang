$root = (Resolve-Path $PSScriptRoot).Path
$prefix = 'http://localhost:5173/'
$listener = [System.Net.HttpListener]::new()
$listener.Prefixes.Add($prefix)
$listener.Start()
Start-Process $prefix
Write-Host "Tro tan tra mang dang chay tai $prefix"
Write-Host "Dong cua so nay de dung web."

$mime = @{
  '.html'='text/html; charset=utf-8'; '.js'='text/javascript; charset=utf-8'; '.css'='text/css; charset=utf-8';
  '.json'='application/json; charset=utf-8'; '.sql'='text/plain; charset=utf-8'; '.ttf'='font/ttf'; '.png'='image/png'; '.svg'='image/svg+xml; charset=utf-8'; '.webp'='image/webp'; '.jpg'='image/jpeg';
}

try {
  while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    try {
      $relative = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath.TrimStart('/'))
      if ([string]::IsNullOrWhiteSpace($relative)) { $relative = 'index.html' }
      $candidate = [IO.Path]::GetFullPath((Join-Path $root $relative))
      if (-not $candidate.StartsWith($root, [StringComparison]::OrdinalIgnoreCase)) {
        $ctx.Response.StatusCode = 403
      } elseif (Test-Path -LiteralPath $candidate -PathType Leaf) {
        $bytes = [IO.File]::ReadAllBytes($candidate)
        $ext = [IO.Path]::GetExtension($candidate).ToLowerInvariant()
        $ctx.Response.ContentType = if ($mime.ContainsKey($ext)) { $mime[$ext] } else { 'application/octet-stream' }
        $ctx.Response.ContentLength64 = $bytes.Length
        $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
      } else {
        $ctx.Response.StatusCode = 404
      }
    } finally {
      $ctx.Response.Close()
    }
  }
} finally {
  $listener.Stop()
  $listener.Close()
}
