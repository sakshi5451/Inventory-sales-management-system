$body = @{email="admin@erp.com"; password="admin123"} | ConvertTo-Json
try {
    $response = Invoke-RestMethod -Uri http://localhost:8080/api/auth/login -Method Post -ContentType "application/json" -Body $body
    $response | ConvertTo-Json
} catch {
    $_.Exception.Message
    $_.ErrorDetails
    $_.Exception.Response
}
