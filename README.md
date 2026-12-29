<p align="center"><a href="https://z-brenner.github.io/chromatic-x/"><img src="docs/banner.jpg" alt="Turn any photo into a dark, grainy film still. Three peasant women stare at the camera."></a></p>

<h1 align="center">CHROMATIC-X</h1>

<p align="center">Turn any photo into a dark, grainy film still.<br>Free, open source, and your photo stays on your device.</p>

<p align="center"><a href="https://z-brenner.github.io/chromatic-x/"><b>Open the app</b></a></p>

<p align="center"><img src="docs/wipe.webp" width="460" alt="Animation: a color photo wipes to the film version and back. The red blouses turn black."></p>

## Before and after

These use the default Daylight look with no adjustments.

![Before: a woman in a bright red blouse. After: the same blouse is almost black and her skin and headscarf show heavy texture.](docs/faces.jpg)

![Before: a woman in a crimson velvet skirt in a green wood. After: the skirt is black and the wood is gray.](docs/velvet.jpg)

![Before: a woman spinning yarn on the steps of a log house. After: a dark, high-texture film version.](docs/spinner.jpg)

## How it works

Early black-and-white film couldn't see red. Lips, rust and red cloth all came out nearly black. CHROMATIC-X rebuilds that look in five steps.

![The five steps, side by side](docs/steps.jpg)

| Step | What happens |
|---|---|
| 1. Remove the red | Only green and blue light are kept. Red cloth turns black, and skin turns darker and rougher. |
| 2. Expose the negative | The picture is recorded on simulated Kodak Double-X film, squeezed into about half its usual range. |
| 3. Restore the contrast | Stretching it back out brings up the grain, and the texture in hair, skin and cloth. |
| 4. Add a trace of color | A copy at 250% saturation is blended back in at 8%. |
| 5. Print it dark | Whites are held down to gray, and the frame turns slightly cold. |

Before step 1, the app adapts to your photo. It corrects the color of the light, sets the exposure, brightens faces and shadows, and sharpens soft photos so hair, skin and cloth keep the texture of real film.

## Inspired by *Werwulf*

The process follows what cinematographer Jarin Blaschke has described for Robert Eggers' film *Werwulf*. He shot in color, removed the red, recorded the result onto black-and-white film, and mixed a little of the color back in.

## Features

![The editor, with a before and after slider and a row of looks](docs/editor.png)

- Seven looks, previewed live on your own photo: Daylight, Low sun, Dusk, Interior, Firelight, Moonlight and Silver print
- JPEG, PNG, WebP and about 40 camera RAW formats
- Before and after slider, undo, and a view of every step
- Simple sliders up front, with fine controls for everything else
- 1.37:1 film crop, and background blur for photos of people
- Saves up to 4,096 pixels on the long side, or a before and after picture
- Keyboard shortcuts: 1 to 7 for looks, C to compare, Z to zoom, Ctrl or Cmd+Z to undo

## How accurate is it?

It's a simulation, not a measured film profile.

| Part | Based on |
|---|---|
| Red removal, equal green and blue, 250% color at 8%, half tonal range | Published interviews with the cinematographer |
| Film contrast and grain strength | Kodak data sheet H-1-5222: gamma 0.66, rms granularity 14 |
| Tone, color cast, fine detail and grain texture | Measured from eleven released stills, which are compressed web images |
| Grain pattern | Simulated crystals, adapted from [SilverGrain](https://github.com/kjerk/silvergrain) |
| Automatic exposure, white balance, face brightening, lens glow, film toe and fog, moonlight mix | Tuned by eye on 24 varied photos |

## Known limits

- Automatic exposure favors the middle of the frame. Use Brightness if your subject is near an edge.
- Background blur is made for people and can pick out the wrong thing in other photos.
- No released still matches the Low sun look, so that one is a guess.
- It has been tested in desktop Chrome and at phone size. Reports from real phones, Safari and Firefox are welcome.

## Run it yourself

There's no build step. Serve the folder and open the address it prints.

```sh
git clone https://github.com/z-brenner/chromatic-x.git
cd chromatic-x
python3 -m http.server 8000
```

| Path | Purpose |
|---|---|
| `index.html` | The site, the editor and the whole image pipeline |
| `raw-worker.js`, `flashraw/` | RAW decoding with FlashRaw |
| `cutout-worker.js`, `cutout/` | Finding the person for background blur, with MODNet |
| `home/`, `sample-*.jpg` | Homepage pictures and sample photos |

Next up: measured film profiles from [spektrafilm](https://github.com/andreavolpato/spektrafilm).

## Credits and license

Sample photos are by Sergei Prokudin-Gorskii, from the Library of Congress, in the public domain. Third-party components keep their own licenses, listed in [NOTICE.txt](NOTICE.txt).

Copyright (C) 2026 Zachary Brenner. Licensed under the [GNU Affero General Public License](LICENSE.txt), version 3 or later.

CHROMATIC-X is not affiliated with or endorsed by Kodak or the makers of *Werwulf*.
