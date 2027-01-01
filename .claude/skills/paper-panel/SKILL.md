---
name: paper-panel
description: Wes's Paper Panel look for his music and instrument web apps (Lull, Pocket, Driftfield, Orbit, drøne, müte, Loops, Layers, silt). Use whenever building, restyling or editing the UI of any of these, adding a module, knob, slider, switch or readout to them, or starting a new app in the family, even if he only names the app and not the look.
---

# Paper Panel

Each app is a small physical control panel made of heavy, fine paper, lit from the top left and seen from straight above. These are instruments and also kinetic art, so every surface should feel made: cut, pressed, raised, screwed down.

**The one idea: nothing floats.** Every element is raised off the sheet, pressed into it, cut through it, or seated in it, and the light says which.

## Start from the kit

Don't redraw the controls. They took many rounds to get right and are in `assets/`:

- `paper-panel.css`: surfaces, panels, screws, buttons, keys, switches, lights, windows, and three tones
- `paper-panel.js`: `PP.knob`, `PP.slider`, `PP.dots` (dot matrix), `PP.control` (drag and arrow keys), `PP.screws`, `PP.backlight` (palette from one accent), `PP.lit` (backlit window), `PP.line` (graphics on top)
- `starter.html`: one of everything, wired up. Read it first to see how the parts are used. `?tone=mid` and `?acc=5E9E98` preview changes.

Deliver a single HTML file with the CSS and JS inlined. Copy them in with a script instead of retyping them.

**Editing an existing app:** work from its current file and keep its own code for these parts unless the job is a restyle. The apps predate the kit and don't share its class names. Lull is the source of truth: if the kit and the current Lull disagree, Lull wins, except for backlit windows (see Accent).

**When restyling, change only the look.** Keep structure, controls, labels and sound engine exactly as they are. If a layout change would help, suggest it separately.

## Tone and accent

Each app earns its own shade.

| App | Tone | Accent |
|---|---|---|
| Lull | light | amber `#FFB94A` |
| Pocket | mid, warm putty with ivory keys | teal `#2AA69C` |
| Driftfield | dark only ("Night"), no light mode | one colour per mode; take them from its file |
| Others | read the current file | read the current file |

For a new app, pick a tone that suits it and an accent the family isn't using. Set the accent once with `PP.backlight('#hex')`; everything lit derives from it. To make a new tone, copy a tone block in the CSS and change its variables.

One accent per app. The exceptions are deliberate: Driftfield's modes and Orbit's sounds use colour to tell things apart. There, a thing keeps its colour everywhere it appears.

## Rules

**Light**
- One light, top left. Shadows fall down and right. Raised parts are lit on their top-left edge, holes on their bottom-right.
- Height is shown only by shadow length, never by tilt or perspective.
- No outer glows, neon or coloured shadows. On light paper the shadow is warm grey-brown, never black.

**Surface**
- Paper grain felt more than seen. No background dots, grids or lines.
- Sharp corners everywhere. Only things round by nature are round: knobs, caps, screws, lights, dots.

**Panels**
- Modules sit flush in one frame, 5px apart, with a seam and four screws at random angles. No drop shadows, no floating cards.

**Type**
- App name: Antonio Light, lowercase, unless the app has a logo. UI: IBM Plex Mono, uppercase, widely tracked. No serif italics.
- Regular type is flat, never embossed.
- Dot matrix is raised like braille and is for things that change: tempo, key, time, the value on a display. Look for these chances; a pass without dot matrix loses the look. Static labels, slider values and numerals printed on a part stay in the system font.
- Keep dot matrix at its chunky resolution. Don't double the dots for detail.
- No tagline or descriptor text under titles, and no stats beside the logo.

**Accent**
- Always pressed into the sheet, never sitting on top.
- Small parts (switch tracks) are solid. Large areas are backlit windows: tinted acrylic in a hole with one bulb behind the centre. Hottest in the middle, most saturated at the walls, shade falling in from every edge, a thin moulded lip and two soft glints. Light stays inside the window.
- It should read as lit glass, not enamel. Enamel is what you get from a flat or pale fill, paper grain over the window, or a bevel that follows the graphics.
- Glass and graphics are separate layers. Draw the window with `PP.lit`, then graphics on top with `PP.line`, and put `.glass` on the canvas. The line is its own object: one colour end to end, a small contact shadow, and no effect on the colour beneath it. Never run both through one filter.
- Older apps, Lull included, still use the earlier `#deboss` filter with two bulbs. This is the one place the kit wins over Lull; swap it in when an app is next restyled.

**Controls**
- Knob: tall, knurled, slit pointer, slit ticks open up to the value.
- Slider: a row of slits, open up to the value.
- Button: a cap in a hole. Pressed or latched, it drops. Use `.lit` only where the accent earns it.
- Play and stop: default to an icon change. Lull's does not light up.
- Button-heavy panels: use `.key`, which travels like a keyboard key.
- Switch: recessed track, sliding square block. Accent when on.
- Indicator lights flash on a hit only. They never mean "enabled"; the switch says that.
- Display windows are square holes cut through the sheet, with no extra text or counters on them.

**Logos**
- Never parked in the top-left corner like a website nav bar. Build the logo into the instrument, aligned with real controls. Lull's is softly debossed into a flat panel that rises into the screen; drøne's sits in the wheel module above Mode; Orbit's is on the disc module.
- Use Wes's supplied logo files. Don't redraw them.

## Layout and taste

- **Alignment is the look.** Each module has one shared column: readouts, meters, knob edges and switches start on the same left edge, and sliders line up across neighbouring modules. After moving anything, recheck its neighbours.
- **Proximity means connection.** Controls that work together sit together. Nothing hangs in empty space; a stray button belongs inside a module.
- **Speak quietly.** When unsure, take the subtler option. Nothing strobes.
- **Something worth watching.** Give modules a small display that responds to the real sound, not decoration on a loop.

## Before sending

1. Screenshot at desktop (1440), phone (390) and, for Pocket or Layers, the Fire tablet (1024x600). Look at the pictures; don't just check for errors.
2. Zoom in on edges: shared left edges, level sliders, equal panel heights, nothing clipped.
3. Compare with the current Lull. Does it look made from the same material?
4. Size canvases from their CSS box. Reading `canvas.width` back makes them grow on every redraw.
5. Say what was tested and what wasn't, especially real iPhone or Fire hardware.

Send the one changed file and say exactly which folder it goes in. Wes pushes it himself. Apps locked on his site ship as `.lab` files and need re-locking first.

## Where this doesn't apply

Skip it for the personal site itself (it features the apps, so it must not be skinned like one), client work, and apps with their own identity, unless Wes asks.
