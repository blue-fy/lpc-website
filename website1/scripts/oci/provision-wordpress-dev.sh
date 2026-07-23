#!/usr/bin/env bash
set -euo pipefail

SITE_DIR="/var/www/lpc-dev/public"
DB_NAME="${DB_NAME:-wordpress}"
DB_USER="${DB_USER:-wordpress}"
DB_PASS="${DB_PASS:-wordpress}"
DB_ROOT_PASS="${DB_ROOT_PASS:-rootpassword}"
SITE_URL="${SITE_URL:-http://localhost}"
SITE_TITLE="${SITE_TITLE:-London Pentecostal Church Dev}"
ADMIN_USER="${ADMIN_USER:-admin}"
ADMIN_PASS="${ADMIN_PASS:-changeme123!}"
ADMIN_EMAIL="${ADMIN_EMAIL:-admin@example.test}"
PHP_VERSION="${PHP_VERSION:-8.3}"

sudo apt update
sudo apt install -y nginx mariadb-server unzip curl git rsync software-properties-common
sudo add-apt-repository ppa:ondrej/php -y
sudo apt update
sudo apt install -y \
  "php${PHP_VERSION}-fpm" \
  "php${PHP_VERSION}-mysql" \
  "php${PHP_VERSION}-xml" \
  "php${PHP_VERSION}-curl" \
  "php${PHP_VERSION}-mbstring" \
  "php${PHP_VERSION}-zip" \
  "php${PHP_VERSION}-gd" \
  "php${PHP_VERSION}-intl"

sudo mysql -e "ALTER USER 'root'@'localhost' IDENTIFIED BY '${DB_ROOT_PASS}';" || true
sudo mysql -uroot -p"${DB_ROOT_PASS}" -e "CREATE DATABASE IF NOT EXISTS ${DB_NAME} CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
sudo mysql -uroot -p"${DB_ROOT_PASS}" -e "CREATE USER IF NOT EXISTS '${DB_USER}'@'localhost' IDENTIFIED BY '${DB_PASS}';"
sudo mysql -uroot -p"${DB_ROOT_PASS}" -e "GRANT ALL PRIVILEGES ON ${DB_NAME}.* TO '${DB_USER}'@'localhost'; FLUSH PRIVILEGES;"

sudo mkdir -p "${SITE_DIR}"
sudo chown -R ubuntu:www-data /var/www/lpc-dev

if [ ! -f "${SITE_DIR}/wp-load.php" ]; then
  curl -O https://wordpress.org/latest.zip
  unzip -q latest.zip
  rsync -a wordpress/ "${SITE_DIR}/"
  rm -rf wordpress latest.zip
fi

if ! command -v wp >/dev/null 2>&1; then
  curl -L https://raw.githubusercontent.com/wp-cli/builds/gh-pages/phar/wp-cli.phar -o wp-cli.phar
  chmod +x wp-cli.phar
  sudo mv wp-cli.phar /usr/local/bin/wp
fi

sudo tee /etc/nginx/sites-available/lpc-dev >/dev/null <<EOF
server {
    listen 80;
    server_name _;
    root ${SITE_DIR};
    index index.php index.html;

    client_max_body_size 64M;

    location / {
        try_files \$uri \$uri/ /index.php?\$args;
    }

    location ~ \.php$ {
        include snippets/fastcgi-php.conf;
        fastcgi_pass unix:/run/php/php${PHP_VERSION}-fpm.sock;
    }
}
EOF

sudo ln -sf /etc/nginx/sites-available/lpc-dev /etc/nginx/sites-enabled/lpc-dev
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl restart "php${PHP_VERSION}-fpm" nginx mariadb

cd "${SITE_DIR}"

if [ ! -f wp-config.php ]; then
  wp config create --dbname="${DB_NAME}" --dbuser="${DB_USER}" --dbpass="${DB_PASS}" --dbhost=localhost --skip-check
fi

if ! wp core is-installed; then
  wp core install --url="${SITE_URL}" --title="${SITE_TITLE}" --admin_user="${ADMIN_USER}" --admin_password="${ADMIN_PASS}" --admin_email="${ADMIN_EMAIL}" --skip-email
fi

wp rewrite structure '/%postname%/' --hard
wp option update timezone_string 'Europe/London'

echo "OCI WordPress dev base installed at ${SITE_DIR}"
