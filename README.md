# Our Little Universe

A cinematic, single-page digital storytelling experience built with HTML, CSS, and vanilla JavaScript.

## Run locally

Open `index.html` directly, or serve the folder with:

```powershell
cd our-little-universe
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Replace the photos

Put JPG or PNG files in `assets/images/`. To add a gallery photo, put its filename in one of the empty slots in `extraPhotoFiles` in `js/gallery.js`. Add its optional label in the matching slot in `extraPhotoLabels`:

```js
const extraPhotoFiles = ["1798649685398.jpg", ""];
const extraPhotoLabels = ["Label foto yang Anda inginkan", ""];
```

Leave the matching label empty if you do not want text shown under the photo. The file and label at the same position belong together. Add another empty slot to both lists if you need more space. Keep the original five photo entries if you want to retain their existing titles.

The page also uses selected photos in the introduction and timeline. Update their `src` values in `index.html` when needed.

## Replace the videos

Put MP4 or WebM files in `assets/videos/` and update the `videos` array in `js/gallery.js`. Keep videos as MP4/H264 for broad browser support.

## Replace the music

Put an MP3, WAV, or OGG file in `assets/audio/`. Add or update this line in `js/music.js`:

```js
audio.src = "assets/audio/your-soundtrack.mp3";
```

Music starts only after the visitor presses the floating play button. The current soundtrack is `The 1975 - About You (Official).mp3`, stored in the website folder as `assets/audio/about-you.mp3`.

## See used assets

Open `ASSET_USAGE.md` for the current selected-photo, video, and soundtrack list. Photos in the gallery also display a small **Used** badge.

## Edit the timeline

Update the `<article class="timeline-item">` blocks in `index.html`. Change the `<time>`, `<h3>`, and description text directly.

## Edit the personal letter

Find `<!-- EDIT YOUR PERSONAL LETTER HERE -->` in `index.html`. Replace the text and paragraphs inside `.letter-paper` directly. No JavaScript changes are required.

## Deploy to GitHub Pages

1. Create a GitHub repository and upload the `our-little-universe` folder.
2. Open **Settings > Pages**.
3. Select the `main` branch and `/ (root)` folder.
4. Save and wait for GitHub to publish the site.

If the folder is deployed as a repository subfolder rather than the repository root, keep all relative asset paths unchanged.
