# Grid WF

A grid-layout watch face for the Suunto Vertical 2 (466 px round display), built with the SuuntoPlus Editor.
White values on black, labels in the watch's accent colour, and most cells are tap buttons that cycle through extra data.

![Default view](screenshots/1-default.png)

## Layout

| Cell | Default | Tap 1 | Tap 2 |
|---|---|---|---|
| Top | STEPS (with goal arc) | KCAL | |
| Row 2, left | RES (resources %) | LOG (training time h:mm) | |
| Row 2, middle | Yesterday / today / tomorrow date strip | MOON (phase icon + lit %) | |
| Row 2, right | Temperature (°C) | BARO trend arrow | hPa (sea-level pressure) |
| Clock row, left | WEEK number | SLEEP (last night h:mm) | |
| Clock row, centre | HH:MM | | |
| Clock row, right | Seconds | | |
| Bottom, left | FCST (forecast icon, now) | +3H | +6H |
| Bottom, middle | ALT (altitude m) | SUNRISE | SUNSET |
| Bottom, right | LO/HI (today's forecast range) | OUT (current outside temp) | |
| Bottom pill | Battery % (green, yellow below 40%, red below 20%) | | |

Also shown: the system status icon (sync, charging, DND...) top left, a clock icon next to it when an alarm is set, and a red STORM label when the storm alarm is active.

![After one tap on each cell](screenshots/2-tapped-once.png)
![After two taps](screenshots/3-tapped-twice.png)

## Views

`main.js` picks the template from the watch's `viewMode`:

| viewMode | Template | What it is |
|---|---|---|
| 0 | `wf.html` | Full face when you raise your wrist |
| 1 | `wf-lowp.html` | Always-on (low power): date + clock (drawn as outline on the watch), drifts 1 px a minute against burn-in, no taps |
| 2 | `wf-preview.html` | Static thumbnail (`pre-q.png`, 272×272) in the watch-face picker |

![Low power view](screenshots/4-low-power.png)

## Files

| File | Purpose |
|---|---|
| `manifest.json` | App id `zwgrid01`, version, templates, `pre-q.png` image, default theme |
| `main.js` | Chooses the template per view mode |
| `wf.html` | Full view: layout, data subscriptions and tap logic |
| `wf-lowp.html` | Always-on view |
| `wf-preview.html` + `pre-q.png` | Picker thumbnail |
| `gridwf01-*.wfa` | Build output from the Editor |

## Build and install

1. Open `C:\GIT\SuuntoPlus` in VS Code with the SuuntoPlus Editor extension.
2. In **SuuntoPlus Apps**, hover `grid-wf` and click **Build**, then **Deploy to Watch** (watch on USB).
3. Raise the `version` in `manifest.json` on every deploy, or the watch may keep the old copy.
4. Syncing the watch with the Suunto app removes side-loaded faces; deploy again afterwards.

Note: building watch faces needs a patched Editor (the watchface flag in the extension's `out/out.js`); an extension update undoes the patch.

## Notes

- Data: steps `/Activity/ActivityMonitor/StepsCount`, kcal `/Activity/TrainingLab/Daily/ActiveEnergy`, resources `/Activity/TrainingLab/StressBalance`, logbook `/Activity/History/Total/0/Duration`, altitude `/Fusion/Altitude`, pressure `/Fusion/Altitude/SeaLevelPressure`, sleep `/Daily/Sleep/0/Duration`, sunrise/sunset `/Outdoor/Sunrise|Sunset/Today` (formatted with `time HH:mm` so the watch's time zone applies), weather `/Weather/...`, battery `/Device/Power/BatteryLevel`.
- Unverified paths (RES, LOG, alarm) are subscribed last inside `try {}` so a missing one only blanks its own cell.
- Only Suunto's `f-*` fonts work on the watch. A Casio/LCD image-font version failed on the watch and was dropped.
- Old versions and unused images are in `C:\GIT\SuuntoPlus\_unused\grid-wf\`.
