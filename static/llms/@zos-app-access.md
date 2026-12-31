> **[Context]** Runtime: Device (`@zos/app-access`) | App Kind: Mini Program | Min API_LEVEL: 3.6 | Permission: data:user.hd.workout | Anti-Hallucination: Import from `@zos/app-access`; do NOT use legacy `hmUI`/`hmSensor`/`hmApp`/`hmFS` globals.

# @zos/app-access

System App Access

## getSportData

### Import

```js
import { getSportData } from '@zos/app-access'
```

### Typings

- Description: Get real-time workout data
- API_LEVEL: 3.6
- Permission: `data:user.hd.workout`
- Signature: `function getSportData( options: getSportData.Options, callback: (callbackResult: getSportData.CallbackResult) => void, ): getSportData.Result`

> Start from API_LEVEL `3.6`. Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Get real-time workout data.

> **ℹ️ Info**
>
> permission code: `data:user.hd.workout`

## Type

```ts
function getSportData(options: Options, callback: (callbackResult: CallbackResult) => void): Result
```

## Parameters

### Options

| Property | Type                | Required | Default | Description                                | API_LEVEL |
| -------- | ------------------- | -------- | ------- | ------------------------------------------ | --------- |
| type     | `string` | Yes      | -       | Workout metric key, refer to the keys of `SportType` | 3.6       |

### CallbackResult

| Property | Type                | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                | API_LEVEL |
| -------- | ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| code     | `number` | Result status code, `0` means success, non-`0` means failure                                                                                                                                                                                                                                                                                                                                                                                                               | 3.6       |
| data     | `string` | Workout data as a JSON string. Parse it with `JSON.parse` into `Array<object>`, where each item contains the queried metric key (string value), `name` (localized metric label), and an optional `unit` field (e.g. `{"distance":"9.99", "unit": "km", "name": "Distance"}`). Available metrics vary dynamically by active workout type, device sensors, and connected peripherals; if the current workout does not support the queried `type`, `code` is non-zero or `data` is empty — always check `code === 0` and handle empty results gracefully | 3.6       |

### Result

| Type                 | Description                                                              |
| -------------------- | ------------------------------------------------------------------------ |
| `boolean` | If it returns `true`, it means the call was successful, otherwise failed |

### SportType

Supports **203** real-time workout metrics organized into **11** categories, starting from `API_LEVEL 3.6`. Each row's example column shows the shape of `JSON.parse(data)[0]`:

- Metrics with a physical unit include `unit` (switching between metric and imperial with system settings).
- Formatted durations (e.g. `"01:15:15"`), pace strings, and dimensionless scores omit `unit`.
- If the active workout does not provide the requested `type` or lacks the required sensor/peripheral, the callback returns a non-zero `code` or an empty array `[]`.

#### 1. Core General: Duration, Distance, Speed, Calories & Sets (20)

`total_duration`, `duration`, and `calories` apply to all workouts; lap, set, distance, and speed metrics apply to the workout types listed in each row and depend on GPS, pool length, or connected sensors.

| Metric Key (`type`) | Description | Applicable Workouts | Example Item (`JSON.parse(data)[0]`) |
| --- | --- | --- | --- |
| `total_duration` | Total workout duration (including paused and rest time) | All workouts | `{"total_duration": "01:20:45", "name": "Total Duration"}` |
| `duration` | Active exercise duration (excluding paused and rest time) | All workouts | `{"duration": "01:15:15", "name": "Duration"}` |
| `current_section_duration` | Current segment duration | Running, Walking, Outdoor Cycling, Swimming, Mountaineering, Trail Running, Paragliding, Skydiving, Kitesurfing, Ultramarathon | `{"current_section_duration": "00:08:32", "name": "Lap Duration"}` |
| `previous_section_duration` | Previous segment duration | Running, Walking, Outdoor Cycling, Swimming, Mountaineering, Trail Running, Paragliding, Skydiving, Kitesurfing, Ultramarathon | `{"previous_section_duration": "00:09:10", "name": "Previous Lap Duration"}` |
| `avg_section_duration` | Average segment duration | Running, Walking, Outdoor Cycling, Swimming, Mountaineering, Trail Running, Paragliding, Skydiving, Kitesurfing, Ultramarathon | `{"avg_section_duration": "00:08:51", "name": "Avg Lap Duration"}` |
| `current_group_duration` | Current set duration | Strength Training, Indoor Fitness, Rowing Machine, Jump Rope | `{"current_group_duration": "00:01:25", "name": "Set Duration"}` |
| `exercise_duration` | Active exercise time (excluding set rest) | Set-based workouts (Strength Training, Indoor Fitness, Jump Rope, etc.) | `{"exercise_duration": "00:32:10", "name": "Exercise Time"}` |
| `rest_duration` | Total rest duration across sets or stages | Set-based workouts (Strength Training, Indoor Fitness, Jump Rope, etc.); Ultramarathon | `{"rest_duration": "00:05:40", "name": "Rest Duration"}` |
| `lap_rest_duration` | Current rest stage duration | Ultramarathon | `{"lap_rest_duration": "00:02:15", "name": "Current Rest"}` |
| `section_order` | Current set number | Set-based workouts (Strength Training, Indoor Fitness, Jump Rope, etc.) | `{"section_order": "3", "name": "Set Number"}` |
| `distance` | Total distance (unit varies by workout and unit setting) | Running, Walking, Outdoor Cycling, Swimming, Mountaineering, Skiing, Soccer, Paragliding, Kitesurfing | `{"distance": "9.99", "unit": "km", "name": "Distance"}` |
| `current_section_distance` | Current segment distance | Running, Walking, Outdoor Cycling, Swimming, Mountaineering, Trail Running, Cross-Country Skiing, Paragliding, Kitesurfing, Ultramarathon | `{"current_section_distance": "1.00", "unit": "km", "name": "Lap Distance"}` |
| `previous_section_distance` | Previous segment distance | Running, Walking, Outdoor Cycling, Swimming, Mountaineering, Trail Running, Cross-Country Skiing, Paragliding, Kitesurfing, Ultramarathon | `{"previous_section_distance": "1.00", "unit": "km", "name": "Previous Lap Distance"}` |
| `speed` | Current speed | Running, Walking, Outdoor Cycling, Swimming, Mountaineering, Skiing, Soccer, Paragliding, Surfing, Outdoor Rowing, Diving, Ultramarathon | `{"speed": "12.4", "unit": "km/h", "name": "Speed"}` |
| `avg_speed` | Average speed | Running, Walking, Outdoor Cycling, Swimming, Mountaineering, Skiing, Soccer, Paragliding, Surfing, Ultramarathon | `{"avg_speed": "11.2", "unit": "km/h", "name": "Average Speed"}` |
| `max_speed` | Maximum speed | Running, Walking, Outdoor Cycling, Swimming, Mountaineering, Skiing, Soccer, Paragliding, Surfing, Ultramarathon | `{"max_speed": "16.8", "unit": "km/h", "name": "Max Speed"}` |
| `current_section_speed` | Current segment average speed | Running, Walking, Outdoor Cycling, Swimming, Mountaineering, Trail Running, Skiing, Paragliding, Surfing, Ultramarathon | `{"current_section_speed": "11.8", "unit": "km/h", "name": "Lap Speed"}` |
| `previous_section_speed` | Previous segment average speed | Running, Walking, Outdoor Cycling, Swimming, Mountaineering, Trail Running, Skiing, Paragliding, Surfing, Ultramarathon | `{"previous_section_speed": "11.5", "unit": "km/h", "name": "Previous Lap Speed"}` |
| `calories` | Total calories burned | All workouts | `{"calories": "485", "unit": "kcal", "name": "Calories"}` |
| `current_calories` | Current set calories burned | Strength Training, Indoor Fitness, Rowing Machine | `{"current_calories": "42", "unit": "kcal", "name": "Set Calories"}` |

#### 2. Heart Rate & HR Zones (14)

Heart-rate and HR-zone percentage metrics apply to all workouts (HR strap supported); lap HR metrics apply to lap-enabled workouts.

| Metric Key (`type`) | Description | Applicable Workouts | Example Item (`JSON.parse(data)[0]`) |
| --- | --- | --- | --- |
| `hr` | Current heart rate | All workouts | `{"hr": "148", "unit": "bpm", "name": "Heart Rate"}` |
| `avg_hr` | Average heart rate | All workouts | `{"avg_hr": "142", "unit": "bpm", "name": "Average HR"}` |
| `current_avg_hr` | Current set average heart rate | Strength Training, Indoor Fitness, Jump Rope | `{"current_avg_hr": "136", "unit": "bpm", "name": "Set Avg HR"}` |
| `interval_hr` | Heart rate zone (fractional progress within zone) | All workouts | `{"interval_hr": "3.4", "name": "HR Zone"}` |
| `max_hr_percent` | Percentage of maximum heart rate (follows Zepp App HR zone settings) | All workouts | `{"max_hr_percent": "78", "unit": "%", "name": "%Max HR"}` |
| `reserved_hr_percent` | Percentage of heart rate reserve (follows Zepp App HR reserve settings) | All workouts | `{"reserved_hr_percent": "72", "unit": "%", "name": "%HRR"}` |
| `avg_max_hr_percent` | Average percentage of maximum heart rate | All workouts | `{"avg_max_hr_percent": "75", "unit": "%", "name": "Avg %Max HR"}` |
| `avg_reserved_hr_percent` | Average percentage of heart rate reserve | All workouts | `{"avg_reserved_hr_percent": "68", "unit": "%", "name": "Avg %HRR"}` |
| `current_section_hr` | Current segment average heart rate | Running, Walking, Cycling, Swimming, Mountaineering, Skiing, Trail, Tennis, Outdoor Rowing, Skydiving, Paragliding, Kitesurfing | `{"current_section_hr": "150", "unit": "bpm", "name": "Lap HR"}` |
| `current_max_hr_percent` | Current segment % of max heart rate | Running, Walking, Cycling, Swimming, Mountaineering, Skiing, Trail, Tennis, Outdoor Rowing, Skydiving, Paragliding, Kitesurfing | `{"current_max_hr_percent": "79", "unit": "%", "name": "Lap %Max HR"}` |
| `current_reserved_hr_percent` | Current segment % of HR reserve | Running, Walking, Cycling, Swimming, Mountaineering, Skiing, Trail, Tennis, Outdoor Rowing, Skydiving, Paragliding, Kitesurfing | `{"current_reserved_hr_percent": "73", "unit": "%", "name": "Lap %HRR"}` |
| `previous_section_hr` | Previous segment average heart rate | Running, Walking, Cycling, Swimming, Mountaineering, Skiing, Trail, Tennis, Outdoor Rowing, Skydiving, Paragliding, Kitesurfing | `{"previous_section_hr": "146", "unit": "bpm", "name": "Previous Lap HR"}` |
| `previous_max_hr_percent` | Previous segment % of max heart rate | Running, Walking, Cycling, Swimming, Mountaineering, Skiing, Trail, Tennis, Outdoor Rowing, Skydiving, Paragliding, Kitesurfing | `{"previous_max_hr_percent": "77", "unit": "%", "name": "Previous Lap %Max HR"}` |
| `previous_reserved_hr_percent` | Previous segment % of HR reserve | Running, Walking, Cycling, Swimming, Mountaineering, Skiing, Trail, Tennis, Outdoor Rowing, Skydiving, Paragliding, Kitesurfing | `{"previous_reserved_hr_percent": "70", "unit": "%", "name": "Previous Lap %HRR"}` |

#### 3. Running, Trail, Pace, Cadence/Stride & Running Power (21)

Covers pace, cadence, stride, and running power across Running, Walking, Mountaineering, Swimming, Cross-Country Skiing, and Ultramarathon.

| Metric Key (`type`) | Description | Applicable Workouts | Example Item (`JSON.parse(data)[0]`) |
| --- | --- | --- | --- |
| `pace` | Current pace (`/100m` or `/100yd` in swimming) | Running, Walking, Swimming, Mountaineering, Cross-Country Skiing, Ultramarathon | `{"pace": "5'12''", "name": "Pace"}` |
| `avg_pace` | Average pace | Running, Walking, Swimming, Mountaineering, Cross-Country Skiing, Ultramarathon | `{"avg_pace": "5'20''", "name": "Average Pace"}` |
| `current_avg_pace` | Current segment average pace | Running, Walking, Swimming, Mountaineering, Cross-Country Skiing, Ultramarathon | `{"current_avg_pace": "5'15''", "name": "Lap Pace"}` |
| `previous_avg_pace` | Previous segment average pace | Running, Walking, Swimming, Mountaineering, Cross-Country Skiing, Ultramarathon | `{"previous_avg_pace": "5'24''", "name": "Previous Lap Pace"}` |
| `cadence` | Current cadence (step rate for running; pedal cadence for cycling) | Running, Walking, Mountaineering, Ultramarathon; Cycling (cadence sensor) | `{"cadence": "180", "unit": "spm", "name": "Cadence"}` |
| `avg_cadence` | Average cadence (step rate or cycling pedal cadence) | Running, Walking, Mountaineering, Ultramarathon; Cycling (cadence sensor) | `{"avg_cadence": "176", "unit": "spm", "name": "Average Cadence"}` |
| `current_cadence` | Current segment cadence | Running, Walking, Mountaineering, Ultramarathon; Cycling (cadence sensor) | `{"current_cadence": "178", "unit": "spm", "name": "Lap Cadence"}` |
| `previous_cadence` | Previous segment cadence | Running, Walking, Mountaineering, Ultramarathon; Cycling (cadence sensor) | `{"previous_cadence": "175", "unit": "spm", "name": "Previous Lap Cadence"}` |
| `stride` | Current stride length | Running, Walking, Mountaineering, Ultramarathon | `{"stride": "112", "unit": "cm", "name": "Stride"}` |
| `avg_stride` | Average stride length | Running, Walking, Mountaineering, Ultramarathon | `{"avg_stride": "108", "unit": "cm", "name": "Average Stride"}` |
| `current_stride` | Current segment average stride length | Running, Walking, Mountaineering, Ultramarathon | `{"current_stride": "110", "unit": "cm", "name": "Lap Stride"}` |
| `previous_stride` | Previous segment average stride length | Running, Walking, Mountaineering, Ultramarathon | `{"previous_stride": "107", "unit": "cm", "name": "Previous Lap Stride"}` |
| `stride_count` | Total step count | Running, Walking, Mountaineering, Ultramarathon | `{"stride_count": "10840", "name": "Steps"}` |
| `running_power` | Current running power | Outdoor Running, Track Running, Ultramarathon | `{"running_power": "265", "unit": "W", "name": "Running Power"}` |
| `max_running_power` | Maximum running power | Outdoor Running, Track Running, Ultramarathon | `{"max_running_power": "342", "unit": "W", "name": "Max Running Power"}` |
| `avg_running_power` | Average running power | Outdoor Running, Track Running, Ultramarathon | `{"avg_running_power": "258", "unit": "W", "name": "Avg Running Power"}` |
| `last_lap_running_power` | Previous lap running power | Outdoor Running, Track Running, Ultramarathon | `{"last_lap_running_power": "261", "unit": "W", "name": "Prev Lap Run Power"}` |
| `running_rest_duration` | Total rest duration (ultramarathon / trail) | Ultramarathon | `{"running_rest_duration": "00:12:30", "name": "Rest Duration"}` |
| `running_duration` | Running stage duration | Ultramarathon | `{"running_duration": "00:42:18", "name": "Running Time"}` |
| `running_distance` | Running stage distance | Ultramarathon | `{"running_distance": "10.00", "unit": "km", "name": "Running Distance"}` |
| `running_avg_pace` | Average pace during running stage | Ultramarathon | `{"running_avg_pace": "4'14''", "name": "Running Avg Pace"}` |

#### 4. Cycling Power & Cadence Peripherals (11)

Covers cycling and running power, power-to-weight ratio, mechanical work, and max cycling cadence; cycling peripheral metrics require a paired Bluetooth power meter or cadence sensor.

| Metric Key (`type`) | Description | Applicable Workouts | Example Item (`JSON.parse(data)[0]`) |
| --- | --- | --- | --- |
| `power` | Current power output | Outdoor Running, Track Running, Ultramarathon, Indoor Cycling, Outdoor Cycling | `{"power": "220", "unit": "W", "name": "Power"}` |
| `avg_power` | Average power output | Outdoor Running, Track Running, Ultramarathon, Indoor Cycling, Outdoor Cycling | `{"avg_power": "205", "unit": "W", "name": "Average Power"}` |
| `max_power` | Maximum power output | Outdoor Running, Track Running, Ultramarathon, Indoor Cycling, Outdoor Cycling | `{"max_power": "418", "unit": "W", "name": "Max Power"}` |
| `3s_avg_power` | 3-second average power | Indoor Cycling, Outdoor Cycling (power meter) | `{"3s_avg_power": "218", "unit": "W", "name": "3s Avg Power"}` |
| `10s_avg_power` | 10-second average power | Indoor Cycling, Outdoor Cycling (power meter) | `{"10s_avg_power": "214", "unit": "W", "name": "10s Avg Power"}` |
| `30s_avg_power` | 30-second average power | Indoor Cycling, Outdoor Cycling (power meter) | `{"30s_avg_power": "210", "unit": "W", "name": "30s Avg Power"}` |
| `lap_avg_power` | Current lap average power | Indoor Cycling, Outdoor Cycling (power meter) | `{"lap_avg_power": "212", "unit": "W", "name": "Lap Power"}` |
| `previous_avg_power` | Previous lap average power | Indoor Cycling, Outdoor Cycling (power meter) | `{"previous_avg_power": "208", "unit": "W", "name": "Previous Lap Power"}` |
| `power_weight` | Power-to-weight ratio | Indoor Cycling, Outdoor Cycling | `{"power_weight": "3.1", "unit": "W/kg", "name": "Power/Weight"}` |
| `work` | Total mechanical work | Indoor Cycling, Outdoor Cycling (power meter) | `{"work": "480", "unit": "kJ", "name": "Work"}` |
| `fast_cadence` | Maximum cycling cadence | Indoor Cycling, Outdoor Cycling (cadence sensor) | `{"fast_cadence": "106", "unit": "rpm", "name": "Max Cadence"}` |

#### 5. Swimming (Pool & Open Water) (15)

Applies to Swimming workouts (Pool Swimming and Open-Water Swimming).

| Metric Key (`type`) | Description | Applicable Workouts | Example Item (`JSON.parse(data)[0]`) |
| --- | --- | --- | --- |
| `swim_laps` | Total swim laps | Swimming | `{"swim_laps": "24", "name": "Laps"}` |
| `current_swim_laps` | Current segment swim laps | Swimming | `{"current_swim_laps": "8", "name": "Lap Count"}` |
| `previous_swim_laps` | Previous segment swim laps | Swimming | `{"previous_swim_laps": "8", "name": "Previous Laps"}` |
| `total_swim_stroke_count` | Total swim strokes | Swimming | `{"total_swim_stroke_count": "480", "name": "Total Strokes"}` |
| `current_swim_stroke_count` | Current segment swim strokes | Swimming | `{"current_swim_stroke_count": "162", "name": "Segment Strokes"}` |
| `previous_swim_stroke_count` | Previous segment swim strokes | Swimming | `{"previous_swim_stroke_count": "158", "name": "Previous Strokes"}` |
| `avg_swim_section_stroke_count` | Average swim strokes per segment | Swimming | `{"avg_swim_section_stroke_count": "160", "name": "Avg Seg Strokes"}` |
| `avg_swim_stroke_distance` | Average distance per swim stroke | Swimming | `{"avg_swim_stroke_distance": "2.1", "unit": "m", "name": "Stroke Distance"}` |
| `swim_stroke_speed` | Current swim stroke rate | Swimming | `{"swim_stroke_speed": "28", "unit": "spm", "name": "Stroke Rate"}` |
| `current_swim_stroke_speed` | Current segment swim stroke rate | Swimming | `{"current_swim_stroke_speed": "27", "unit": "spm", "name": "Seg Stroke Rate"}` |
| `previous_swim_stroke_speed` | Previous segment swim stroke rate | Swimming | `{"previous_swim_stroke_speed": "29", "unit": "spm", "name": "Prev Stroke Rate"}` |
| `avg_swim_stroke_speed` | Average swim stroke rate | Swimming | `{"avg_swim_stroke_speed": "28", "unit": "spm", "name": "Avg Stroke Rate"}` |
| `avg_swim_swolf` | Average Swolf efficiency score | Swimming | `{"avg_swim_swolf": "38", "name": "Average Swolf"}` |
| `current_swim_swolf` | Current segment Swolf score | Swimming | `{"current_swim_swolf": "37", "name": "Segment Swolf"}` |
| `previous_swim_swolf` | Previous segment Swolf score | Swimming | `{"previous_swim_swolf": "39", "name": "Previous Swolf"}` |

#### 6. Outdoor Altitude, Ascent, Gradient, Barometer & Temperature (25)

Elevation, ascent, and gradient metrics apply to outdoor workouts; barometric metrics require a barometer; temperature metrics apply to Swimming, Diving, and Spearfishing.

| Metric Key (`type`) | Description | Applicable Workouts | Example Item (`JSON.parse(data)[0]`) |
| --- | --- | --- | --- |
| `altitude` | Current elevation | Outdoor Running, Outdoor Cycling, Walking, Mountaineering, Trail Running, Skiing, Surfing, Ultramarathon | `{"altitude": "328", "unit": "m", "name": "Elevation"}` |
| `max_altitude` | Maximum elevation | Outdoor Running, Outdoor Cycling, Walking, Mountaineering, Trail Running, Skiing, Surfing, Ultramarathon | `{"max_altitude": "512", "unit": "m", "name": "Max Elevation"}` |
| `min_altitude` | Minimum elevation | Outdoor Running, Outdoor Cycling, Walking, Mountaineering, Trail Running, Skiing, Surfing, Ultramarathon | `{"min_altitude": "145", "unit": "m", "name": "Min Elevation"}` |
| `avg_altitude` | Average elevation | Outdoor Running, Outdoor Cycling, Walking, Mountaineering, Trail Running, Skiing, Surfing, Ultramarathon | `{"avg_altitude": "296", "unit": "m", "name": "Avg Elevation"}` |
| `total_up_altitude` | Total ascent | Outdoor Running, Outdoor Cycling, Walking, Mountaineering, Trail Running, Cross-Country Skiing, Ultramarathon | `{"total_up_altitude": "420", "unit": "m", "name": "Total Ascent"}` |
| `current_up_altitude` | Current segment ascent | Outdoor Running, Outdoor Cycling, Walking, Mountaineering, Trail Running, Cross-Country Skiing, Ultramarathon | `{"current_up_altitude": "85", "unit": "m", "name": "Lap Ascent"}` |
| `previous_up_altitude` | Previous segment ascent | Outdoor Running, Outdoor Cycling, Walking, Mountaineering, Trail Running, Cross-Country Skiing, Ultramarathon | `{"previous_up_altitude": "110", "unit": "m", "name": "Prev Lap Ascent"}` |
| `total_down_altitude` | Total descent | Outdoor Running, Outdoor Cycling, Walking, Mountaineering, Trail Running, Cross-Country Skiing, Ultramarathon | `{"total_down_altitude": "395", "unit": "m", "name": "Total Descent"}` |
| `current_down_altitude` | Current segment descent | Outdoor Running, Outdoor Cycling, Walking, Mountaineering, Trail Running, Cross-Country Skiing, Ultramarathon | `{"current_down_altitude": "60", "unit": "m", "name": "Lap Descent"}` |
| `previous_down_altitude` | Previous segment descent | Outdoor Running, Outdoor Cycling, Walking, Mountaineering, Trail Running, Cross-Country Skiing, Ultramarathon | `{"previous_down_altitude": "90", "unit": "m", "name": "Prev Lap Descent"}` |
| `vertical_speed` | Vertical speed | Running, Walking, Outdoor Cycling, Mountaineering, Skiing, Paragliding, Ultramarathon | `{"vertical_speed": "420", "unit": "m/h", "name": "Vertical Speed"}` |
| `slope_total_rising_distance` | Total uphill climbing distance | Outdoor Running, Outdoor Cycling, Walking, Mountaineering, Trail Running, Cross-Country Skiing, Ultramarathon | `{"slope_total_rising_distance": "2450", "unit": "m", "name": "Climbing Dist"}` |
| `slope_current_rising_distance` | Current segment uphill distance | Outdoor Running, Outdoor Cycling, Walking, Mountaineering, Trail Running, Cross-Country Skiing, Ultramarathon | `{"slope_current_rising_distance": "620", "unit": "m", "name": "Lap Climb Dist"}` |
| `slope_previous_rising_distance` | Previous segment uphill distance | Outdoor Running, Outdoor Cycling, Walking, Mountaineering, Trail Running, Cross-Country Skiing, Ultramarathon | `{"slope_previous_rising_distance": "580", "unit": "m", "name": "Prev Climb Dist"}` |
| `slope` | Current gradient (positive uphill, negative downhill) | Outdoor Running, Outdoor Cycling, Walking, Mountaineering, Trail Running, Skiing, Surfing, Ultramarathon | `{"slope": "6.2", "unit": "%", "name": "Gradient"}` |
| `avg_slope` | Average gradient | Outdoor Running, Outdoor Cycling, Walking, Mountaineering, Trail Running, Skiing, Surfing, Ultramarathon | `{"avg_slope": "4.8", "unit": "%", "name": "Avg Gradient"}` |
| `current_slope` | Current segment average gradient | Outdoor Running, Outdoor Cycling, Walking, Mountaineering, Trail Running, Cross-Country Skiing, Ultramarathon | `{"current_slope": "5.5", "unit": "%", "name": "Lap Gradient"}` |
| `previous_slope` | Previous segment average gradient | Outdoor Running, Outdoor Cycling, Walking, Mountaineering, Trail Running, Cross-Country Skiing, Ultramarathon | `{"previous_slope": "4.1", "unit": "%", "name": "Prev Lap Gradient"}` |
| `borameter` | Barometric pressure | Outdoor workouts (requires barometer) | `{"borameter": "1013.2", "unit": "hPa", "name": "Barometer"}` |
| `avg_airpressure` | Average barometric pressure | Fishing, outdoor workouts (requires barometer) | `{"avg_airpressure": "1012.5", "unit": "hPa", "name": "Avg Pressure"}` |
| `max_airpressure` | Maximum barometric pressure | Fishing, outdoor workouts (requires barometer) | `{"max_airpressure": "1015.0", "unit": "hPa", "name": "Max Pressure"}` |
| `min_airpressure` | Minimum barometric pressure | Fishing, outdoor workouts (requires barometer) | `{"min_airpressure": "1010.8", "unit": "hPa", "name": "Min Pressure"}` |
| `temperature` | Current barometer sensor temperature (watch-body temperature, not body temperature) | Swimming, Diving, Spearfishing | `{"temperature": "22.5", "unit": "°C", "name": "Temperature"}` |
| `max_temperature` | Maximum barometer sensor temperature | Swimming, Diving, Spearfishing | `{"max_temperature": "25.1", "unit": "°C", "name": "Max Temp"}` |
| `min_temperature` | Minimum barometer sensor temperature | Swimming, Diving, Spearfishing | `{"min_temperature": "19.8", "unit": "°C", "name": "Min Temp"}` |

#### 7. Rock Climbing, Mountaineering & Stair Climbing (20)

Climbing duration and elevation-speed metrics apply to Rock Climbing, Indoor Climbing, and Bouldering; floor and stair-height metrics apply to Stair Climbing.

| Metric Key (`type`) | Description | Applicable Workouts | Example Item (`JSON.parse(data)[0]`) |
| --- | --- | --- | --- |
| `climbing_duration` | Climbing duration (excluding rest) | Rock Climbing, Indoor Climbing, Bouldering | `{"climbing_duration": "00:28:15", "name": "Climbing Time"}` |
| `current_avg_elevation_speed` | Current set average ascent speed | Rock Climbing, Indoor Climbing, Bouldering | `{"current_avg_elevation_speed": "12.5", "unit": "m/min", "name": "Set Ascent Speed"}` |
| `avg_elevation_speed` | Average ascent speed | Rock Climbing, Indoor Climbing, Bouldering | `{"avg_elevation_speed": "11.2", "unit": "m/min", "name": "Avg Ascent Speed"}` |
| `current_elevation` | Current set elevation gain | Rock Climbing, Indoor Climbing, Bouldering | `{"current_elevation": "18", "unit": "m", "name": "Set Ascent"}` |
| `previous_elevation` | Previous set elevation gain | Rock Climbing, Indoor Climbing, Bouldering | `{"previous_elevation": "20", "unit": "m", "name": "Prev Set Ascent"}` |
| `current_decline` | Current set elevation loss | Rock Climbing, Indoor Climbing, Bouldering | `{"current_decline": "16", "unit": "m", "name": "Set Descent"}` |
| `previous_decline` | Previous set elevation loss | Rock Climbing, Indoor Climbing, Bouldering | `{"previous_decline": "19", "unit": "m", "name": "Prev Set Descent"}` |
| `climb_up_floors` | Total floors ascended | Stair Climbing | `{"climb_up_floors": "42", "name": "Floors Climbed"}` |
| `current_climb_up_floors` | Current segment floors ascended | Stair Climbing | `{"current_climb_up_floors": "12", "name": "Seg Floors Up"}` |
| `previous_climb_up_floors` | Previous segment floors ascended | Stair Climbing | `{"previous_climb_up_floors": "10", "name": "Prev Floors Up"}` |
| `climb_down_floors` | Total floors descended | Stair Climbing | `{"climb_down_floors": "8", "name": "Floors Down"}` |
| `current_climb_down_floors` | Current segment floors descended | Stair Climbing | `{"current_climb_down_floors": "2", "name": "Seg Floors Down"}` |
| `previous_climb_down_floors` | Previous segment floors descended | Stair Climbing | `{"previous_climb_down_floors": "3", "name": "Prev Floors Down"}` |
| `climb_up_floors_in_min` | Floors ascended per minute | Stair Climbing | `{"climb_up_floors_in_min": "3.5", "name": "Floors/Min"}` |
| `climb_up_altitude` | Total stair ascent height | Stair Climbing | `{"climb_up_altitude": "126", "unit": "m", "name": "Stair Ascent"}` |
| `current_climb_up_altitude` | Current segment stair ascent height | Stair Climbing | `{"current_climb_up_altitude": "36", "unit": "m", "name": "Seg Stair Ascent"}` |
| `previous_climb_up_altitude` | Previous segment stair ascent height | Stair Climbing | `{"previous_climb_up_altitude": "30", "unit": "m", "name": "Prev Stair Ascent"}` |
| `climb_down_altitude` | Total stair descent height | Stair Climbing | `{"climb_down_altitude": "24", "unit": "m", "name": "Stair Descent"}` |
| `current_climb_down_altitude` | Current segment stair descent height | Stair Climbing | `{"current_climb_down_altitude": "6", "unit": "m", "name": "Seg Stair Descent"}` |
| `previous_climb_down_altitude` | Previous segment stair descent height | Stair Climbing | `{"previous_climb_down_altitude": "9", "unit": "m", "name": "Prev Stair Descent"}` |

#### 8. Skiing, Snowboarding, Ski Mountaineering & Glide Ratio (20)

Descent metrics apply to Skiing and Ski Mountaineering; glide-ratio metrics apply to Paragliding.

| Metric Key (`type`) | Description | Applicable Workouts | Example Item (`JSON.parse(data)[0]`) |
| --- | --- | --- | --- |
| `downhill_count` | Number of descents | Skiing | `{"downhill_count": "8", "name": "Downhills"}` |
| `downhill_duration` | Total descent duration | Skiing | `{"downhill_duration": "00:46:20", "name": "Descent Time"}` |
| `total_climb_duration` | Total ascent duration | Ski Mountaineering | `{"total_climb_duration": "00:52:10", "name": "Ascent Time"}` |
| `total_downhill_distance` | Total descent distance | Skiing | `{"total_downhill_distance": "14.6", "unit": "km", "name": "Total Downhill Dist"}` |
| `current_downhill_distance` | Current descent distance | Skiing | `{"current_downhill_distance": "1.8", "unit": "km", "name": "Current Downhill"}` |
| `previous_downhill_distance` | Previous descent distance | Ski Mountaineering | `{"previous_downhill_distance": "2.1", "unit": "km", "name": "Prev Downhill Dist"}` |
| `total_downhill_altitude` | Total descent elevation drop | Skiing | `{"total_downhill_altitude": "2850", "unit": "m", "name": "Total Drop"}` |
| `current_downhill_altitude` | Current descent elevation drop | Skiing | `{"current_downhill_altitude": "360", "unit": "m", "name": "Current Drop"}` |
| `previous_downhill_altitude` | Previous descent elevation drop | Ski Mountaineering | `{"previous_downhill_altitude": "395", "unit": "m", "name": "Prev Drop"}` |
| `avg_downhill_speed` | Average descent speed | Ski Mountaineering | `{"avg_downhill_speed": "34.2", "unit": "km/h", "name": "Avg Downhill Speed"}` |
| `previous_downhill_speed` | Previous descent average speed | Ski Mountaineering | `{"previous_downhill_speed": "36.5", "unit": "km/h", "name": "Prev Downhill Speed"}` |
| `max_downhill_speed` | Maximum descent speed | Ski Mountaineering | `{"max_downhill_speed": "58.4", "unit": "km/h", "name": "Max Downhill Speed"}` |
| `max_downhill_slope` | Maximum descent gradient | Skiing, Ski Mountaineering | `{"max_downhill_slope": "32.0", "unit": "%", "name": "Max Downhill Slope"}` |
| `avg_downhill_slope` | Average descent gradient | Skiing, Ski Mountaineering | `{"avg_downhill_slope": "18.5", "unit": "%", "name": "Avg Downhill Slope"}` |
| `max_downhill_angle` | Maximum descent angle | Skiing, Ski Mountaineering | `{"max_downhill_angle": "17.7", "unit": "°", "name": "Max Downhill Angle"}` |
| `avg_downhill_angle` | Average descent angle | Skiing, Ski Mountaineering | `{"avg_downhill_angle": "10.5", "unit": "°", "name": "Avg Downhill Angle"}` |
| `glide_ratio` | Current glide ratio (horizontal distance / vertical drop) | Paragliding | `{"glide_ratio": "8.5", "name": "Glide Ratio"}` |
| `avg_glide_ratio` | Average glide ratio | Paragliding | `{"avg_glide_ratio": "7.8", "name": "Avg Glide Ratio"}` |
| `current_glide_ratio` | Current segment glide ratio | Paragliding | `{"current_glide_ratio": "8.2", "name": "Seg Glide Ratio"}` |
| `previous_glide_ratio` | Previous segment glide ratio | Paragliding | `{"previous_glide_ratio": "7.4", "name": "Prev Glide Ratio"}` |

#### 9. Watersports: Rowing, Paddle, Surfing & Kitesurfing (15)

Rowing metrics apply to Rowing Machine and Outdoor Rowing; surfing metrics apply to Surfing; jump metrics apply to Kitesurfing.

| Metric Key (`type`) | Description | Applicable Workouts | Example Item (`JSON.parse(data)[0]`) |
| --- | --- | --- | --- |
| `total_boat_count` | Total rowing strokes | Rowing Machine | `{"total_boat_count": "620", "name": "Total Strokes"}` |
| `current_boat_count` | Current set rowing strokes | Rowing Machine | `{"current_boat_count": "125", "name": "Set Strokes"}` |
| `boating_frequency` | Current rowing stroke rate | Rowing Machine, Outdoor Rowing | `{"boating_frequency": "26", "unit": "spm", "name": "Stroke Rate"}` |
| `boating_avg_frequency` | Average stroke rate (active rowing only) | Rowing Machine, Outdoor Rowing | `{"boating_avg_frequency": "25", "unit": "spm", "name": "Avg Stroke Rate"}` |
| `boating_current_frequency` | Current set average stroke rate | Rowing Machine, Outdoor Rowing | `{"boating_current_frequency": "27", "unit": "spm", "name": "Set Stroke Rate"}` |
| `boating_pull` | Stroke pull phase duration | Rowing Machine, Outdoor Rowing | `{"boating_pull": "0.9", "unit": "s", "name": "Pull Time"}` |
| `boating_push` | Stroke recovery phase duration | Rowing Machine, Outdoor Rowing | `{"boating_push": "1.4", "unit": "s", "name": "Recovery Time"}` |
| `surfing_count` | Total wave rides | Surfing | `{"surfing_count": "14", "name": "Surfing Count"}` |
| `surfing_duration` | Total wave-riding duration | Surfing | `{"surfing_duration": "00:08:42", "name": "Surfing Time"}` |
| `kitesurfing_duration` | Current wave ride duration | Surfing | `{"kitesurfing_duration": "00:00:34", "name": "Current Wave Time"}` |
| `current_surfing_distance` | Current wave ride distance | Surfing | `{"current_surfing_distance": "128", "unit": "m", "name": "Wave Distance"}` |
| `total_surfing_distance` | Total wave-riding distance | Surfing | `{"total_surfing_distance": "1.85", "unit": "km", "name": "Total Surf Dist"}` |
| `current_surfing_max_speed` | Current wave maximum speed | Surfing | `{"current_surfing_max_speed": "24.6", "unit": "km/h", "name": "Wave Max Speed"}` |
| `flying_count` | Total glide/jump count | Kitesurfing | `{"flying_count": "9", "name": "Jump Count"}` |
| `max_jump_height` | Maximum jump height | Kitesurfing | `{"max_jump_height": "6.4", "unit": "m", "name": "Max Jump Height"}` |

#### 10. Freediving, Spearfishing & Fishing (12)

Depth and dive-interval metrics apply to Diving and Spearfishing; catch and cast metrics apply to Spearfishing or Fishing.

| Metric Key (`type`) | Description | Applicable Workouts | Example Item (`JSON.parse(data)[0]`) |
| --- | --- | --- | --- |
| `surface_duration` | Current surface interval duration | Diving, Spearfishing | `{"surface_duration": "00:02:30", "name": "Surface Time"}` |
| `current_diving_duration` | Current dive duration | Outdoor Freediving, Indoor Freediving, Spearfishing | `{"current_diving_duration": "00:01:18", "name": "Dive Time"}` |
| `previous_diving_duration` | Previous dive duration | Outdoor Freediving, Indoor Freediving, Spearfishing | `{"previous_diving_duration": "00:01:12", "name": "Prev Dive Time"}` |
| `diving_count` | Total number of dives | Diving, Spearfishing | `{"diving_count": "12", "name": "Dive Count"}` |
| `diving_speed` | Current vertical dive speed | Diving, Spearfishing | `{"diving_speed": "0.8", "unit": "m/s", "name": "Dive Speed"}` |
| `depth` | Current depth | Diving, Spearfishing | `{"depth": "12.4", "unit": "m", "name": "Depth"}` |
| `avg_depth` | Average dive depth | Diving, Spearfishing | `{"avg_depth": "9.8", "unit": "m", "name": "Avg Depth"}` |
| `max_depth` | Maximum dive depth | Diving, Spearfishing | `{"max_depth": "18.6", "unit": "m", "name": "Max Depth"}` |
| `previous_max_depth` | Previous dive maximum depth | Diving, Spearfishing | `{"previous_max_depth": "16.2", "unit": "m", "name": "Prev Max Depth"}` |
| `caught_count` | Spearfishing catch count | Spearfishing | `{"caught_count": "3", "name": "Catch Count"}` |
| `fish_count` | Fish caught count | Fishing | `{"fish_count": "5", "name": "Fish Count"}` |
| `rod_count` | Fishing cast/rod count | Fishing | `{"rod_count": "18", "name": "Cast Count"}` |

#### 11. Racket Sports, Golf, Jump Rope, Fitness & Air Sports (30)

Covers Tennis shots, Golf, Jump Rope, Strength Training reps, Skydiving, and Paragliding altitude metrics.

| Metric Key (`type`) | Description | Applicable Workouts | Example Item (`JSON.parse(data)[0]`) |
| --- | --- | --- | --- |
| `brandish_total_count` | Total racket shots | Tennis | `{"brandish_total_count": "320", "name": "Total Shots"}` |
| `brandish_positive_count` | Forehand shots | Tennis | `{"brandish_positive_count": "168", "name": "Forehand Shots"}` |
| `brandish_negative_count` | Backhand shots | Tennis | `{"brandish_negative_count": "112", "name": "Backhand Shots"}` |
| `brandish_serve_count` | Serves | Tennis | `{"brandish_serve_count": "40", "name": "Serves"}` |
| `golf_speed` | Hand speed during golf swing | Golf | `{"golf_speed": "38.6", "unit": "km/h", "name": "Hand Speed"}` |
| `golf_angle` | Swing plane score | Golf | `{"golf_angle": "2.4", "unit": "%", "name": "Swing Plane"}` |
| `golf_up_time` | Backswing duration | Golf | `{"golf_up_time": "0.84", "unit": "s", "name": "Backswing Time"}` |
| `golf_down_time` | Downswing duration | Golf | `{"golf_down_time": "0.28", "unit": "s", "name": "Downswing Time"}` |
| `golf_beat` | Swing rhythm (backswing / downswing ratio) | Golf | `{"golf_beat": "3.0", "name": "Swing Rhythm"}` |
| `golf_swing_group_count` | Current set golf swings | Golf | `{"golf_swing_group_count": "12", "name": "Set Swings"}` |
| `golf_swing_count` | Total golf swings | Golf | `{"golf_swing_count": "48", "name": "Total Swings"}` |
| `golf_avg_score` | Average golf swing score | Golf | `{"golf_avg_score": "82", "name": "Avg Swing Score"}` |
| `golf_score` | Current golf swing score | Golf | `{"golf_score": "86", "name": "Swing Score"}` |
| `total_count` | Total jump count | Jump Rope | `{"total_count": "1200", "name": "Total Count"}` |
| `current_rope_count` | Current set jump count | Jump Rope | `{"current_rope_count": "240", "name": "Set Jump Count"}` |
| `broken_rope_count` | Broken rope / trip count | Jump Rope | `{"broken_rope_count": "4", "name": "Broken Ropes"}` |
| `continuous_rope_count` | Max consecutive jumps | Jump Rope | `{"continuous_rope_count": "185", "name": "Max Streak"}` |
| `current_fitness_count` | Current set exercise reps | Strength Training | `{"current_fitness_count": "15", "name": "Set Reps"}` |
| `frequency` | Current jump rope frequency | Jump Rope | `{"frequency": "145", "unit": "spm", "name": "Jump Rate"}` |
| `avg_frequency` | Average jump rope frequency | Jump Rope | `{"avg_frequency": "138", "unit": "spm", "name": "Avg Jump Rate"}` |
| `current_frequency` | Current set average jump rope frequency | Jump Rope | `{"current_frequency": "142", "unit": "spm", "name": "Set Jump Rate"}` |
| `skydiving_height` | Initial skydiving exit altitude | Skydiving | `{"skydiving_height": "3800", "unit": "m", "name": "Exit Altitude"}` |
| `height` | Current height (altitude or relative height) | Paragliding | `{"height": "1250", "unit": "m", "name": "Height"}` |
| `max_height` | Maximum height | Paragliding | `{"max_height": "1820", "unit": "m", "name": "Max Height"}` |
| `min_height` | Minimum height | Paragliding | `{"min_height": "320", "unit": "m", "name": "Min Height"}` |
| `avg_height` | Average height | Paragliding | `{"avg_height": "980", "unit": "m", "name": "Avg Height"}` |
| `relative_height` | Relative height from workout start | Rock Climbing, Indoor Climbing, Bouldering | `{"relative_height": "14.5", "unit": "m", "name": "Relative Height"}` |
| `desent_speed` | Descent rate | Skydiving | `{"desent_speed": "52.4", "unit": "m/s", "name": "Descent Speed"}` |
| `max_desent_speed` | Maximum descent rate | Skydiving | `{"max_desent_speed": "61.0", "unit": "m/s", "name": "Max Descent Speed"}` |
| `avg_desent_speed` | Average descent rate | Skydiving | `{"avg_desent_speed": "48.2", "unit": "m/s", "name": "Avg Descent Speed"}` |

## Example

```js
import { getSportData } from '@zos/app-access'

const invoked = getSportData(
  {
    type: 'distance',
  },
  (callbackResult) => {
    const { code, data } = callbackResult
    if (code !== 0 || !data) {
      console.log('sport data unavailable, code:', code)
      return
    }
    try {
      const items = JSON.parse(data)
      if (Array.isArray(items) && items.length > 0) {
        console.log(items[0].distance, items[0].unit)
      }
    } catch (err) {
      console.log('failed to parse sport data:', err)
    }
  },
)
if (!invoked) {
  console.log('getSportData call failed')
}
```

---
