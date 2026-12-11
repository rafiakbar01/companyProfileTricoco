#!/usr/bin/env bash
set -e

PORT="${PORT:-8080}"

# Configure Apache to listen on Render's $PORT
sed -i "s/Listen 80/Listen ${PORT}/g" /etc/apache2/ports.conf
sed -i "s/<VirtualHost \*:80>/<VirtualHost *:${PORT}>/g" /etc/apache2/sites-available/000-default.conf

# If using SQLite fallback, ensure database file exists
if [ "${DB_CONNECTION}" = "sqlite" ] && [ -n "${DB_DATABASE}" ]; then
  mkdir -p "$(dirname "${DB_DATABASE}")"
  touch "${DB_DATABASE}"
  chown www-data:www-data "${DB_DATABASE}"
fi

# Create storage symlink if not present
php artisan storage:link --force || true

# Run migrations automatically if database is reachable
php artisan migrate --force || true

# Cache config & routes for production performance
php artisan config:cache || true
php artisan route:cache || true

exec apache2-foreground
