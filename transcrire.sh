#!/usr/bin/env bash
# Usage : ./transcrire.sh ma-voix.mp3 [dossier-de-sortie]
# Transcrit une voix off en français avec le timing de chaque mot (JSON).
set -euo pipefail
DIR="$(cd "$(dirname "$0")" && pwd)"
"$DIR/whisperx-env/bin/whisperx" "$1" \
  --model large-v3-turbo --language fr \
  --device cpu --compute_type int8 \
  --output_format json --output_dir "${2:-$DIR/public/transcriptions}"
