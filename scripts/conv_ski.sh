#!/bin/zsh
cd "/Users/tanya/Documents/Claude/Projects/Reel studio/reel-engine"
D=node_modules/@remotion/compositor-darwin-arm64; export DYLD_LIBRARY_PATH=$D
i=0
for f in ../источники/ski/*; do
  case "$f" in *.DS_Store) continue;; esac
  i=$((i+1)); n=$(printf "%02d" $i)
  $D/ffmpeg -y -loglevel error -i "$f" -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920" -r 30 -c:v libx264 -crf 22 -pix_fmt yuv420p -an -movflags +faststart public/clips/ski_$n.mp4
  w=$($D/ffprobe -v error -select_streams v -show_entries stream=width,height -of csv=p=0 "$f" | tr '\n' ' ')
  d=$($D/ffprobe -v error -show_entries format=duration -of csv=p=0 public/clips/ski_$n.mp4)
  echo "ski_$n $d $w $(basename "$f")"
done > /private/tmp/claude-501/-Users-tanya-Documents-Claude-Projects-Reel-studio/5487c3c8-1d18-42b7-a97d-e54b8cf74a51/scratchpad/ski_list.txt
echo DONE >> /private/tmp/claude-501/-Users-tanya-Documents-Claude-Projects-Reel-studio/5487c3c8-1d18-42b7-a97d-e54b8cf74a51/scratchpad/ski_list.txt
