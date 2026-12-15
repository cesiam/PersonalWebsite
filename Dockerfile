# Serves the static site with Caddy on the port Railway provides.
FROM caddy:2-alpine
COPY index.html styles.css main.js projects.js /srv/
CMD ["sh", "-c", "caddy file-server --root /srv --listen :${PORT:-8080}"]
