# Code Watchface Checklist & References

- Watchface Maker (visual editor): https://watchface.zepp.com/
- Watchface Guides (`llms` slice): https://docs.zepp.com/llms/watchface-guides.md
- Watchface Quick Start (Web): https://docs.zepp.com/docs/watchface/watchface-quick-start/
- Device screen sizes & preview dimensions: https://docs.zepp.com/devices.json
- `app.json` manifest guide: https://docs.zepp.com/llms/app-json.md
- Developer onboarding: https://docs.zepp.com/docs/guides/become-developer/
- Official samples index: https://docs.zepp.com/docs/samples/

## Code Watchface Official Samples

| Scenario | Guide (`docs.zepp.com`) | Sample Path (`zeppos-samples`) | Key DX Guardrails |
| :--- | :--- | :--- | :--- |
| Timer watchface (`3.0`) | [timer](https://docs.zepp.com/docs/samples/watchface/timer/) | `watchface/3.0/timer` | Pure-code `WatchFace()`; `ONLY_NORMAL`/`ONLY_AOD`/`ONLY_EDIT`, `hmSensor.id.TIME`, `WIDGET_DELEGATE` |
| Color World watchface | [colorWorld](https://docs.zepp.com/docs/samples/watchface/colorWorld/) | Official docs walkthrough | Visual & editable watchface asset patterns |
| Basketball watchface | [basketball](https://docs.zepp.com/docs/samples/watchface/basketball/) | Official docs walkthrough | Pure-code watchface widget layout patterns |

## Verified Pattern

```js
WatchFace({
  init_view() {
    const time = hmSensor.createSensor(hmSensor.id.TIME)
    hmUI.createWidget(hmUI.widget.IMG_TIME, {
      show_level: hmUI.show_level.ONLY_NORMAL | hmUI.show_level.ONLY_AOD,
    })
    time.addEventListener(time.event.MINUTEEND, () => {
      // Update minimal display elements on minute tick
    })
  },
})
```

## Release Checklist

- Every widget specifies `show_level` (explicit normal vs AOD rendering).
- Avoid `createTimer` / `setInterval` polling when `hmSensor.id.TIME` suffices.
- Editable watchfaces configure `edit_type` and `WIDGET_DELEGATE` / `setEnable` cleanly.
- Preview image dimensions match the exact target watch entry in `devices.json`.
