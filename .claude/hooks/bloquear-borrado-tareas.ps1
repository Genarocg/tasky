#!/usr/bin/env bash
# Script para bloquear borrado de data/tasks.json

# Leer todo el stdin
input_data=$(cat)

# Extraer el comando del JSON usando sed
# Busca el valor de "command" en la cadena JSON
command=$(echo "$input_data" | sed -n 's/.*"command"\s*:\s*"\([^"]*\)".*/\1/p')

# Verificar si el comando intenta borrar data/tasks.json
# Patrones a bloquear: rm data/tasks.json, del data/tasks.json, Remove-Item data/tasks.json
if [ -n "$command" ] && echo "$command" | grep -qE "^(rm|del|Remove-Item)\s+data/tasks\.json"; then
    echo "Bloqueado por hook: no se puede borrar data/tasks.json" >&2
    exit 2
fi

# Permitir el comando
exit 0