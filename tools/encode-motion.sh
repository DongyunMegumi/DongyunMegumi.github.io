#!/usr/bin/env bash
# 把两个动态展示视频转成网页可用的尺寸，并抽一张封面图。
set -e
FF="/c/Users/24022/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.1-full_build/bin"
SRC="/e/Blender/渲染"
OUT="/e/AI/WorkBuddy/hexo-blog/portfolio-assets/home/assets/motion"
mkdir -p "$OUT"

encode() {
  local input="$1" name="$2" width="$3" crf="$4" seek="$5"
  echo "[$name] 转码中…"
  "$FF/ffmpeg" -y -v error -i "$input" \
    -vf "scale=${width}:-2:flags=lanczos" \
    -c:v libx264 -crf "$crf" -preset medium -pix_fmt yuv420p \
    -movflags +faststart -an "$OUT/$name.mp4"
  "$FF/ffmpeg" -y -v error -ss "$seek" -i "$OUT/$name.mp4" -frames:v 1 -q:v 4 "$OUT/$name.jpg"
  printf '%-12s mp4 %s  poster %s\n' "$name" \
    "$(du -h "$OUT/$name.mp4" | cut -f1)" "$(du -h "$OUT/$name.jpg" | cut -f1)"
}

encode "$SRC/怪盗少女_4K竖屏展示_相机灯光同步版.mp4" kaito-motion 1080 27 1.5
encode "$SRC/晶.mp4" akira-motion 1280 26 1.0
echo "完成"
