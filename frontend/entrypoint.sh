#!/bin/sh
# entrypoint.sh

# Leer secretos y exportarlos como variables de entorno
[ -f /run/secrets/backend_url ] && export VITE_API_URL=$(cat /run/secrets/backend_url)

exec nginx -g "daemon off;"
