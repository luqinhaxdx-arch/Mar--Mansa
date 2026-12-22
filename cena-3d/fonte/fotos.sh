#!/bin/bash
# Fotos sempre iguais da cena: bash cena-3d/fonte/fotos.sh <pasta de saída>
CH="${CHROME:-/c/Program Files/Google/Chrome/Application/chrome.exe}"; R="$(pwd -W 2>/dev/null || pwd)"; O="$1"; P="$(mktemp -d)"
f(){ "$CH" --headless=new --user-data-dir="$P" --no-first-run --hide-scrollbars --window-size=1600,900 --use-angle=d3d11 --virtual-time-budget=6000 --screenshot="$O/$1.png" "file:///$R/cena-3d/ABRIR-CENA-3D.html?limpo&parado&$2" >/dev/null 2>&1; }
f normal "t=14.5"; f rasante "t=14&az=-12&el=3&dist=20"; f tras "t=13&az=205&el=8&dist=17"; f frente "t=16&az=62&el=11&dist=17"; f cima "t=15&az=-38&el=36&dist=23"; f chalana "t=14&barco=2&dist=27&az=-14"
