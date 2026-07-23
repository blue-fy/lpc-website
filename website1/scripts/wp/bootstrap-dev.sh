#!/bin/sh
set -eu

wp core is-installed >/dev/null 2>&1 || wp core install \
  --url="${WORDPRESS_SITE_URL:-http://localhost:8080}" \
  --title="${WORDPRESS_TITLE:-London Pentecostal Church Dev}" \
  --admin_user="${WORDPRESS_ADMIN_USER:-admin}" \
  --admin_password="${WORDPRESS_ADMIN_PASSWORD:-changeme123!}" \
  --admin_email="${WORDPRESS_ADMIN_EMAIL:-admin@example.test}" \
  --skip-email

wp theme activate lpc-block-theme

wp rewrite structure '/%postname%/' --hard
wp option update blogdescription 'Building a spiritual house for spiritual sacrifices'
wp option update timezone_string 'Europe/London'

mkdir -p wp-content/uploads

/scripts/wp/seed-site.sh

echo "Bootstrap complete."
