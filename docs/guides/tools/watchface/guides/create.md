---
title: Create a Watchface
---

import useBaseUrl from '@docusaurus/useBaseUrl'

# Create a Watchface

Here's a simple Watchface, "Art Ideas-Hi", with the following effects:

<img src={useBaseUrl('/img/zh-cn/docs/watchface/example.png')} width="30%" />

## Preparations

1. A computer with an internet browser ([Google Chrome](https://www.google.com/chrome))
2. Prepare your sliced design assets (see [Watchface Design Resources](../../../../watchface/design-resources.md) or templates in [Watchface Maker](https://watchface.zepp.com/))
3. Go to [Watchface Maker](https://watchface.zepp.com/) and complete developer registration
4. Sign in

## Start

### 1. Create a new Watchface

1. Visit [https://watchface.zepp.com/](https://watchface.zepp.com/)
2. Click the **New** button in the top navigation bar to open the creation page
3. Enter the watchface name, select the watchface type, resolution ([Device Resolution Information](../../../../reference/related-resources/device-list.mdx)), and supported languages, and upload preview images for each supported language
4. Click **Create**. You will be taken to the watchface editor page.

![create.png](/img/docs/guides/tools/watchface/create.png)

### 2.Add a background picture

1. Click "Background" to select "Background" in the pop-up drop-down menu
2. Tap the "Background" module that was just added to the left side of the screen
3. Upload the background picture in the configuration panel on the right

![addBg.png](/img/docs/guides/tools/watchface/add_bg.png)

### 3. Add heart rate

1. Select **Workout & Health** -> **Heart Rate** to add the Heart Rate module
2. Configure the no-data placeholder image (shown when no data is available) and 10 digit images (`0`–`9`) in the right configuration panel
3. Preview the digits in the center canvas, set position to `(110, 80)`, and align horizontally to center

![addHr.png](/img/docs/guides/tools/watchface/add_hr.png)

<img src={useBaseUrl('/img/docs/guides/tools/watchface/hr_pos.png')} width="300" />

### 4. Add pointer time

1. Click **Time** and select **Pointer Time** from the drop-down menu
2. Click **Pointer Time** -> **Hour Hand** in the left panel, then upload the hour hand image (e.g., `pointer/hour.png` from your asset pack) in the right configuration panel
3. Enter the following coordinate information in the configuration panel on the right:

- Center of Watchface rotation - The center point of the entire Watchface, the current Watchface resolution is 454 x 454, so the center coordinate of the Watchface rotation is (227, 227)
- Pointer rotation center - the coordinates of the rotation point on the pointer picture, reference to the figure below can be seen that the pointer rotation center coordinates of the current pointer are (25, 227)

<p>
  <img src={useBaseUrl('/img/zh-cn/docs/watchface/lesson/pointer_pos_info.png')} width="300" />
</p>

Similarly, we configure the minute hand and the second hand in turn, so that we can adjust the preview value of the minute and second hand when adjusting the panel on the right, with the following effect:

![addPointer.png](/img/docs/guides/tools/watchface/add_pointer.png)

### 5. Save the Watchface

Click the "Save" button on the page to save the current Watchface configuration
