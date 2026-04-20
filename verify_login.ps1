$body = @{email="admin@erp.com"; password="admin123"} | ConvertTo-Json
try {
    $response = Invoke-RestMethod -Uri http://localhost:8080/api/auth/login -Method Post -ContentType "application/json" -Body $body
    Write-Host "LOGIN SUCCESSFUL"
    $response | ConvertTo-Json
} catch {
    Write-Host "LOGIN FAILED"
    $_.Exception.Message
}
