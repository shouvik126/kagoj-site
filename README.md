# Kagoj: Fold & Play website

Static website for **Kagoj: Fold & Play** (`com.shouvikpradhan.kagoj`): landing page, support page,
privacy policy and terms of use. Plain HTML, CSS and JavaScript, with no build step or dependencies.

| Page | Use it for |
| --- | --- |
| `index.html` | Marketing URL in App Store Connect |
| `support.html` | **Support URL** in App Store Connect (required) |
| `privacy.html` | **Privacy Policy URL** in App Store Connect (required) |
| `terms.html` | Terms of Use / EULA link (App Store description or App Store Connect → License Agreement) |

Once published on GitHub Pages under the repo name `kagoj-site`:

- https://shouvik126.github.io/kagoj-site/
- https://shouvik126.github.io/kagoj-site/support.html
- https://shouvik126.github.io/kagoj-site/privacy.html
- https://shouvik126.github.io/kagoj-site/terms.html

## Publish on GitHub Pages

```bash
cd kagoj-site
git init -b main
git add .
git commit -m "Kagoj website"
# Create an empty PUBLIC repo named kagoj-site at https://github.com/new, then:
git remote add origin https://github.com/shouvik126/kagoj-site.git
git push -u origin main
```

Then in the repo go to **Settings → Pages → Build and deployment → Deploy from a branch**, and choose `main` / `(root)`.
The site goes live in a minute or two.

`404.html` uses absolute `/kagoj-site/...` paths. If you name the repo something else (or use a custom
domain), update those paths.

## Folder layout

```
assets/
  screenshots/   13 App Store screenshots, 2048 × 2732 PNG (01–08 original, 09–13 trucks & cars)
  img/thumbs/    600 px gallery thumbnails     img/large/  1400 px lightbox images
  img/toys/      transparent 3D toy renders (WebP)
  img/sheets/    printable sheets for each truck
  img/app/       raw in-app captures used in the Trucks section
  video/         fire-engine-fold.mp4 (17 s, 1600 × 900) and its poster frames
  kagoj-press-kit.zip   icon, screenshots, renders, video
css/style.css  js/main.js
```

## Adding a real paper build video

The video on the landing page is an animation made from the app's real printable sheets for the
Fire Rescue Engine (print → cut → fold → glue). To show footage of a real build with real paper:

1. Record it in landscape (16:9). Keep it short (15–40 s), with no audio or with music you have rights to.
2. Export as H.264 MP4 under ~10 MB and save it as `assets/video/real-paper-build.mp4`, plus a still
   frame as `assets/video/real-paper-build.jpg`.
3. In `index.html`, in the `#watch` section, change the `<source src=…>` and `poster=…` to the new
   files, and update the step buttons' `data-t` times (seconds) to match your clip.

## When the app is live

Replace the “Coming soon on the App Store” badge in `index.html` (`.store`) with Apple's official
“Download on the App Store” badge linking to `https://apps.apple.com/app/id6840283530`. Get the badge
from https://developer.apple.com/app-store/marketing/guidelines/.
