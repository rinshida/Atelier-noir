# Using your own construction video (frame sequence)

The hero can play your video frame by frame, driven by scroll: scroll down = video plays forward, scroll up = it plays backward.
If `frontend/src/assets/frames/` contains images, they replace the 3D model. Delete them to go back to 3D.

## 1. Prepare the frames
Naming: `frame_0001.webp`, `frame_0002.webp`, ... in order, with the same number of digits. `.webp`, `.jpg`, `.png` and `.avif` work (WebP is smallest).

Targets (page weight matters a lot):
| | Desktop (`assets/frames/`) | Phones (`assets/frames-mobile/`, optional) |
|---|---|---|
| Width | 1600 px (1280 if the file is heavy) | 800 px |
| Frame count | 100 to 180 | 50 to 80 |
| Size per frame | 60 to 150 KB | 25 to 60 KB |
| Total | about 10 to 25 MB | about 2 to 5 MB |

If the phone folder is empty, phones use the desktop frames (heavier).

### From the video with ffmpeg (free: ffmpeg.org)
Frames per second = wanted frame count / video length in seconds. A 10 s video at 12 fps gives 120 frames.
```bash
mkdir -p frames frames-mobile
ffmpeg -i construction.mp4 -vf "fps=12,scale=1600:-2" -c:v libwebp -quality 75 frames/frame_%04d.webp
ffmpeg -i construction.mp4 -vf "fps=6,scale=800:-2"  -c:v libwebp -quality 70 frames-mobile/frame_%04d.webp
```
### From frames you already have (PNG/JPG named 0001.png, 0002.png ...)
```bash
ffmpeg -i in/%04d.png -vf "scale=1600:-2" -c:v libwebp -quality 75 frames/frame_%04d.webp
```
To keep every 2nd frame only: `-vf "select='not(mod(n\,2))',scale=1600:-2" -vsync vfr`.
Without ffmpeg you can batch-convert in https://squoosh.app or with ImageMagick: `magick mogrify -resize 1600x -format webp -quality 75 *.png`.

### Your video: 238 frames, 1280x720 PNG (ezgif-frame-001.png ...)
Do NOT use the PNGs directly (about 1 MB each, roughly 240 MB in total). Convert them to WebP and keep every 2nd frame (119 frames; the middle frame stays the middle).
Your frames are 1280 px wide, so keep 1280. Do not scale up. From the folder that contains the PNGs:
```bash
mkdir frames
ffmpeg -i ezgif-frame-%03d.png -vf "select=not(mod(n\,2))" -fps_mode vfr -c:v libwebp -quality 75 frames/frame_%04d.webp
```
(older ffmpeg versions use `-vsync vfr` instead of `-fps_mode vfr`). Expect roughly 60 to 120 KB per frame, about 8 to 14 MB in total.
Optional phone set (every 4th frame, 800 px wide, about 60 frames):
```bash
mkdir frames-mobile
ffmpeg -i ezgif-frame-%03d.png -vf "select=not(mod(n\,4)),scale=800:-2" -fps_mode vfr -c:v libwebp -quality 70 frames-mobile/frame_%04d.webp
```
Install ffmpeg: Windows `winget install ffmpeg`, Mac `brew install ffmpeg`.

## 2. Add them
Copy the files into `frontend/src/assets/frames/` (and optionally `frames-mobile/`), then restart `npm run dev`. No code changes.
Do not put them in the zip I send you or in chat; they stay on your computer.

## 3. Match the six stages to your video
The stage text and progress bar switch at fixed scroll positions in `frontend/src/data/constructionStages.js` (the `range` values, 0 to 1).
If your video spends a different share of time on each stage, change them. Position = frame number / total frames.
Example, 120 frames: foundation ends at frame 25, so its range is [0, 0.21] and the next stage starts at 0.21.

## 4. Framing
`FRAME_FOCUS` at the top of `sections/ConstructionHero.jsx` decides what stays visible on screens shaped differently from the video: `[0.5, 0.7]` keeps the middle and leans toward the bottom.
The headline sits top-left and the stage text bottom-left, over soft dark gradients. If the building is hidden by them, tell me and I will move the text.

## Trade-offs
- Pro: it can look as real as your video, with real materials, light and camera work.
- Con: heavy page, and the camera path is fixed. Different screen shapes crop the picture, and nothing can be rotated or interacted with.
- Memory: every frame is decoded by the browser. Keep to the sizes above; very large frames can make older phones stutter.
- Reduced motion: the last frame is shown as a still image and the stages appear as a list.
