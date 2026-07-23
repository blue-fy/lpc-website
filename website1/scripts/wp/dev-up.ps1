$projectRoot = "C:\Projects\LPC-Website"

if (-not (Test-Path "$projectRoot\.env")) {
    Copy-Item "$projectRoot\.env.example" "$projectRoot\.env"
}

docker compose --env-file "$projectRoot\.env" -f "$projectRoot\docker-compose.yml" up -d
docker compose --env-file "$projectRoot\.env" -f "$projectRoot\docker-compose.yml" run --rm --entrypoint sh `
  -e WORDPRESS_SITE_URL=http://localhost:8080 `
  -e WORDPRESS_TITLE="London Pentecostal Church Dev" `
  -e WORDPRESS_ADMIN_USER=admin `
  -e WORDPRESS_ADMIN_PASSWORD=changeme123! `
  -e WORDPRESS_ADMIN_EMAIL=admin@example.test `
  wpcli /scripts/wp/bootstrap-dev.sh
