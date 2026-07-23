# OCI WordPress Dev Deployment

## Goal

Deploy the LPC WordPress mock site to an Oracle Cloud Always Free VM using the same core stack shape intended for production:

- Ubuntu
- Nginx
- PHP-FPM
- MariaDB
- WordPress
- custom theme in Git or copied ZIP
- ACF Pro installed manually

## Recommended OCI shape

- `VM.Standard.A1.Flex`
- 2 OCPU
- 8 GB RAM
- Ubuntu 24.04 LTS
- 100 GB block volume if available in your region allocation

## Network

- open ports `80`, `443`, and optionally `22` only from your IP
- assign a reserved public IP if you want a stable preview URL
- use Cloudflare if you later attach a real domain

## Deployment flow

1. Provision the VM.
2. SSH in as `ubuntu`.
3. Run [scripts/oci/provision-wordpress-dev.sh](C:\Projects\LPC-Website\scripts\oci\provision-wordpress-dev.sh).
4. Copy the theme ZIP or clone the repo.
5. Install ACF Pro into `wp-content/plugins/acf-pro`.
6. Run the WordPress seed/bootstrap commands.
7. Review the mock site and editor workflow.

## Minimal runtime differences from local Docker

- local Docker uses mounted volumes
- OCI uses `/var/www/lpc-dev`
- local Docker manages service networking automatically
- OCI uses system services: `nginx`, `php8.3-fpm`, `mariadb`

## Recommended directory layout on OCI

```text
/var/www/lpc-dev/
  public/
    wp-content/
      themes/
        lpc-block-theme/
      plugins/
        acf-pro/
  backups/
  logs/
```

## Post-install tasks

- set a real admin password
- enable HTTPS with Let's Encrypt when a domain is attached
- configure automatic DB and uploads backups
- restrict SSH
- verify PHP upload limits and permalink rewrites

## Migration path to subscription hosting

- export DB
- copy `wp-content/uploads`
- copy `wp-content/themes/lpc-block-theme`
- copy ACF Pro plugin if licensed
- restore to the target WordPress host
- update `siteurl` and `home`

