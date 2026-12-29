# CHROMATIC-X

CHROMATIC-X gives a photo the look of orthochromatic film printed through Eastman Double-X. It runs in the browser, and photos never leave the device.

**[Open the app](https://z-brenner.github.io/chromatic-x/)**

![The CHROMATIC-X interface with its sample drawing](docs/screenshot.png)

## What it does

The pipeline follows the process that cinematographer Jarin Blaschke has described for Robert Eggers' film *Werwulf*.

1. **Ortho mix.** The red channel is discarded. Green and blue make the black-and-white image, so skin, lips and blood darken while blue eyes and sky brighten.
2. **Thin negative.** That image is recorded onto a simulated Double-X negative using about half the normal tonal scale.
3. **Expansion.** The negative is stretched back to full contrast. This amplifies the grain and costs shadow detail.
4. **Color layer.** A copy of the photo at 250% saturation is mixed back in at 8%.
5. **Final print.** The result is printed dark, with a color cast that changes with brightness.

Every stage can be viewed on its own, and every step has a slider.

## Features

- Opens JPEG, PNG, WebP and about 40 camera RAW formats
- Presets for daylight, low sun, dusk, interiors, firelight and moonlight, plus a brighter silver print
- 1.37:1 film frame with adjustable position and size
- Optional background blur for photos of people, with a cutout that keeps loose hair
- Saves a JPEG at up to 4,096 pixels on the long side

## How accurate it is

| Part | Basis |
|---|---|
| Red removal, equal green and blue, 250% color at 8%, half tonal scale | Published interviews with the cinematographer |
| Film contrast and grain strength | Kodak data sheet H-1-5222: gamma 0.66, rms granularity 14 |
| Tone, color cast and grain by brightness | Measured from eleven released stills, which are compressed web images |
| Film toe, fog, lens glow, vignette, moonlight mix, blend method | Estimated by eye |

This is a simulation and not a measured profile of the film or of Double-X. The Low sun preset has no matching still.

## Run it locally

There is no build step. Serve the folder with any static server, then open the address it prints.

```sh
git clone https://github.com/z-brenner/chromatic-x.git
cd chromatic-x
python3 -m http.server 8000
```

Opening `index.html` directly from disk also works for ordinary photos, but RAW files and background blur need a server.

## Files

| Path | Purpose |
|---|---|
| `index.html` | The interface and the whole image pipeline |
| `raw-worker.js` | Decodes RAW files with FlashRaw |
| `cutout-worker.js` | Finds the person for background blur with MODNet |
| `flashraw/`, `cutout/` | Third-party components, unmodified apart from file names and removed source map comments |

## Known limits

- Background blur is made for people. It can pick out the wrong thing in other photos.
- The app has been tested in desktop Chrome. Reports from phones, Safari and Firefox are welcome.

## Planned

- Physically based grain from the Newson et al. model, using [SilverGrain](https://github.com/kjerk/silvergrain)
- Measured film profiles from [spektrafilm](https://github.com/andreavolpato/spektrafilm)

## License

Copyright (C) 2026 Zachary Brenner. Licensed under the [GNU Affero General Public License](LICENSE.txt), version 3 or later. Third-party components keep their own licenses, which are listed in [NOTICE.txt](NOTICE.txt).

CHROMATIC-X is not affiliated with or endorsed by Kodak, Focus Features or the makers of *Werwulf*.
