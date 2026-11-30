# Share image

`public/og.png` is the 1280×640 card that X, LinkedIn, Discord and Slack show for links to the
site. Upload the same file to GitHub as the repository's social preview (Settings > General >
Social preview).

To change it, edit `og.html`, then render it with headless Chrome:

```sh
cd og
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars \
  --force-device-scale-factor=1 --window-size=1280,640 --allow-file-access-from-files \
  --screenshot="$PWD/../public/og.png" "file://$PWD/og.html"
```

`graph.png` is a 920×880 crop of the Canopy graph screenshot in pi-chat
(`.pi/launch/social/raw/graph.png`, offset 980,800), made with
`sips -c 880 920 --cropOffset 800 980`.

`public/apple-touch-icon.png` is `public/favicon.svg` rendered at 180×180:

```sh
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars \
  --force-device-scale-factor=1 --window-size=180,180 --default-background-color=00000000 \
  --screenshot="$PWD/../public/apple-touch-icon.png" "file://$PWD/icon.html"
```
