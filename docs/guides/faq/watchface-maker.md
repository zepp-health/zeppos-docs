---
title: WatchFace Maker
---

# FAQ

## Q1: What is the difference between choosing a single language and multiple languages when creating a Watchface?

Select **Single Language** if the watchface supports only one language. Select **Multi-Language** if it supports Simplified Chinese, Traditional Chinese, and English. Single-language watchfaces only require one set of language assets, whereas multi-language watchfaces require assets for all 3 languages.

## Q2: Does the preview image of the Watchface support modifications?

Yes. Open the watchface editor page and click the edit icon next to the watchface name in the upper-left corner to update the preview image.

## Q3: What do "Independent" and "Follow" mean in the parent-child relationship?

**Independent** sets the element's coordinates separately. **Follow** keeps the element positioned immediately after the preceding data item as a group.

## Q4: How are digit image resources uploaded in Watchface Maker?

In the digit image panel, choose **Use New Images** and upload images named in order for `0`–`9`. All 10 digit images must have identical dimensions; otherwise, the upload will fail.

## Q5: If digit elements share the same style, do I need to upload them repeatedly?

No. In the digit image selector on the right configuration panel, choose **Use Uploaded Images** to reuse digit images you have already uploaded.

## Q6: What does the center of rotation of the Watchface mean?

It is normally the geometric center of the watchface canvas (for example, `(240, 240)` on a `480 × 480` watchface). For an off-center sub-dial, enter the actual `(x, y)` center coordinate where the hand should pivot on the watchface.

## Q7: What does the center of rotation of the hand (pointer) mean?

It is the anchor coordinate `(x, y)` **within the hand image itself** that aligns with the watchface's rotation center and acts as the pivot point when rotating.

## Q8: How is the layer order of data modules adjusted on the Watchface?

Drag modules up or down in the left-side layer panel to adjust their stacking order.

## Q9: How should the ring radius and ring width parameters be filled in?

**Ring radius** is the distance from the center of the ring to the centerline of the stroke; **ring width** is the stroke thickness in pixels. Adjust both values in the right-side configuration panel while checking the live preview.

## Q10: What is the difference between "Single Display" and "Continuous Display" in image progress?

**Single Display** shows only the single image frame corresponding to the current progress step (for example, one indicator icon per range). **Continuous Display** cumulatively displays frames from the start up to the current progress step.

## Q11: What is a no-data placeholder image?

When a module has no data available, the no-data placeholder image is displayed instead. It is required for modules such as Heart Rate, Weather, and Humidity.

## Q12: How should system status icons be prepared?

For system statuses such as Do Not Disturb, Bluetooth, and Lock, draw the inactive ("off") state on the background image if needed, and upload the active ("on") state icon to the status component.

## Q13: What if exporting reports that the file is too large?

If you see `"Watchface is too big"`, check:
1. Reduce the dimensions or frame count of image progress bars.
2. Simplify complex AOD/Always-On dial scale graphics and reduce unnecessary high-resolution images.

## Q14: What if scanning the QR code fails to download the watchface?

Open **Supported Watches** in the Watchface Maker editor and confirm that the watch model bound to your Zepp App is listed as supported before scanning again.

## Q15: How do I configure the temperature unit image for Zepp OS Watchfaces?

Because Watchface Maker does not currently separate Celsius and Fahrenheit unit images, upload the degree symbol `°` as the temperature unit image. Use the same image height as your temperature digit images for clean alignment.

## Q16: How do I configure the distance unit image for Zepp OS Watchfaces?

Because distance units and values follow the user's Zepp App settings, do not bake the distance unit into the background image. Upload separate unit images for kilometers (`km`) and miles (`mi`) in the distance module's unit configuration.
