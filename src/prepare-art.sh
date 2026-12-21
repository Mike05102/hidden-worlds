#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
images="${1:-/tmp}"
one(){
  local id=$1 source=$2 gravity=$3 sw=$4 lw=$5
  for pair in "small:$sw" "large:$lw"; do
    local size=${pair%:*} w=${pair#*:}; local h=$((w*2/3))
    magick "$source" -gravity "$gravity" -resize "${w}x${h}^" -extent "${w}x${h}" -strip -quality 86 "assets/$id-$size.webp"
  done
}
sheet(){
  local source=$1; shift; [[ -f "$source" ]] || return 0
  local W H; read W H < <(magick identify -format '%w %h\n' "$source")
  local idx=0; for name in "$@"; do
   local cw=$((W/3)) ch=$((H/2)); local x=$((idx%3*cw+2)) y=$((idx/3*ch+2))
   local crop="$images/hw-crop-$name.png"
   magick "$source" -crop "$((cw-4))x$((ch-4))+$x+$y" +repage "$crop"
   one "$name" "$crop" center 360 720; rm "$crop"
   idx=$((idx+1))
  done
}
if [[ -f "$images/hw-hero.png" ]]; then
  one hero "$images/hw-hero.png" center 640 1280
  magick "$images/hw-hero.png" -crop 1016x781+495+116 +repage "$images/hw-moss-detail.png"
  one moss-terrarium "$images/hw-moss-detail.png" center 360 720
fi
sheet "$images/hw-crafts.png" suminagashi cyanotype kintsugi temari kumihimo sashiko
sheet "$images/hw-lab.png" leaf-printing origami-tessellation dip-pen-lettering bookbinding stereoscopy loom-weaving
sheet "$images/hw-wood.png" kokedama pressed-flower botanical-drawing miniature-landscape marbling paper-cutting
sheet "$images/hw-cloth.png" quilling visible-mending nalbinding dorset-button stamp-carving letterpress
sheet "$images/hw-tools.png" paper-clay-miniatures wire-sculpture intaglio-drypoint pinhole-camera tangram-design
