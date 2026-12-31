> **[Context]** Runtime: Device (`@zos/*`), Companion Side Service (`app-side` / `@zeppos/zml`), & Settings (`setting`) | App Kind: Mini Program / Workout Extension | Min API_LEVEL: 3.0 (`data-widget`: 3.6+) | Permission: Declared per sample in `app.json` | Anti-Hallucination: Excludes Watchface samples (`docs/samples/watchface/**`); do NOT mix legacy `hm*` globals into v3+ `@zos/*` projects, and guard `typeof res.body === 'string'`, `try/finally` `closeSync`, listener cleanup, and `px()` scaling.

# Golden Mini Program & Workout Extension Sample Guides

## Samples

_Source: `docs/samples/index.md`_

Official Mini Program and Watchface code samples are organized separately for reference.

## Mini Program

- [Calories](https://docs.zepp.com/docs/samples/app/calories/)
- [ToDoList](https://docs.zepp.com/docs/samples/app/toDoList/)
- [FetchAPI](https://docs.zepp.com/docs/samples/app/fetchAPI/)
- [Showcase](https://docs.zepp.com/docs/samples/app/showcase/)

## Watchface

- [colorWorld](https://docs.zepp.com/docs/samples/watchface/colorWorld/)
- [basketball](https://docs.zepp.com/docs/samples/watchface/basketball/)
- [timer](https://docs.zepp.com/docs/samples/watchface/timer/)

## GitHub Repository Directories

Browse the public sample directories on GitHub:

- **Official samples repository**: [`zepp-health/zeppos-samples`](https://github.com/zepp-health/zeppos-samples)
- **Mini Programs (`API_LEVEL 3.0`)**: [`application/3.0`](https://github.com/zepp-health/zeppos-samples/tree/main/application/3.0) (`3.0-feature`, `calories`, `download`, `fetch-api`, `hello-world`, `notification`, `todo-list`)
- **Mini Programs (`API_LEVEL 4.0`)**: [`application/4.0`](https://github.com/zepp-health/zeppos-samples/tree/main/application/4.0) (`4.0-feature`, `calories`, `fetch-api`, `hello-world`, `todo-list`)
- **Custom Keyboards (`API_LEVEL 4.2`)**: [`application/4.2`](https://github.com/zepp-health/zeppos-samples/tree/main/application/4.2) (`t9-keyboard`, `simple-keyboard`)
- **Workout Extensions (`API_LEVEL 3.5+`)**: [`workout-extensions/3.5`](https://github.com/zepp-health/zeppos-samples/tree/main/workout-extensions/3.5) (`running-data-assistant`, `running-pace-master`, `running-pace-master-with-side-service`)
- **Watchfaces (`3.0` template)**: [`watchface/3.0/timer`](https://github.com/zepp-health/zeppos-samples/tree/main/watchface/3.0/timer)
- **ZML messaging library**: [`zepp-health/zml`](https://github.com/zepp-health/zml)

---

## Calories

_Source: `docs/samples/app/calories.md`_

## Introduction

[Calories - https://github.com/zepp-health/zeppos-samples/tree/main/application/3.0/calories](https://github.com/zepp-health/zeppos-samples/tree/main/application/3.0/calories) (`API_LEVEL 3.0+`) is an application that reads the calorie data consumed on the watch for the day and calculates how much food is equivalent.

> **Multi-screen & newer patterns**
>
> When adapting this sample for new devices, wrap widget coordinates and sizes with `px()` from `@zos/utils`. You can also refer to [FetchAPI](https://docs.zepp.com/docs/samples/app/fetchAPI/) and [ToDoList](https://docs.zepp.com/docs/samples/app/toDoList/).

## Coverage Scenes

- Device App
  - `IMG` widget
  - `TEXT` widget
  - i18n
  - Page Jumping
  - Cross-Page Communications
  - Data Persistence
  - `RADIO_GROUP` widget
  - Multiple device adaptations
- Widget
- Shortcut cards

## Description

The home page shows the calorie data consumed today and the corresponding food consumption.

[Image: caloriesHome]

Click the button at the bottom of the page to switch between different foods, and there are 10 different foods built into the app to choose from.

[Image: caloriesFoodList]

Add Widget and Shortcut cards.

[Image: caloriesFoodCard]

---

## FetchAPI

_Source: `docs/samples/app/fetchAPI.md`_

## Introduction

The [FetchAPI - https://github.com/zepp-health/zeppos-samples/tree/main/application/3.0/fetch-api](https://github.com/zepp-health/zeppos-samples/tree/main/application/3.0/fetch-api) is a complete sample Mini Program for requesting the web interface

> **⚠️ Caution**
>
> This Mini Program shows the whole process of completing a network request. The return value of the network request is simulated using `Promise` and the real interface is not requested.
>
> Developers can request real network data by updating the commented code in the Side Service and passing in the relevant parameters of the fetch API.

> **💡 Tip**
>
> The message.js in the /shared directory of this application is a wrapper around the underlying communication API process, and at this stage it is recommended that developers refer to the usage in the sample application for emulation.

## Coverage Scenes

- Communication between Device App and Side Service
- The Side Service uses the fetch API to request the web interface

## Description

Click on the button to trigger the web request process and display the `HELLO ZEPPOS` words returned in the interface

[Image: FetchAPI]

---

## Showcase

_Source: `docs/samples/app/showcase.md`_

> **Legacy Archive (`API_LEVEL 2.0`)**
>
> This page archives the legacy `API_LEVEL 2.0` JS API catalog and is kept only for historical reference. For `API_LEVEL 3.0+` development, see [Samples](https://docs.zepp.com/docs/samples/) ([Calories](https://docs.zepp.com/docs/samples/app/calories/), [ToDoList](https://docs.zepp.com/docs/samples/app/toDoList/), [FetchAPI](https://docs.zepp.com/docs/samples/app/fetchAPI/)) or browse [`zepp-health/zeppos-samples`](https://github.com/zepp-health/zeppos-samples).

## Introduction

[showcase - https://github.com/zepp-health/zeppos-samples/tree/main/application/2.0/showcase](https://github.com/zepp-health/zeppos-samples/tree/main/application/2.0/showcase) contains code examples for the Zepp OS JS API, allowing developers to experience the open capabilities of Zepp OS more directly.

## Description

[Image: showcase]

[Image: time]

---

## ToDoList

_Source: `docs/samples/app/toDoList.md`_

## Introduction

[ToDoList - https://github.com/zepp-health/zeppos-samples/tree/main/application/3.0/todo-list](https://github.com/zepp-health/zeppos-samples/tree/main/application/3.0/todo-list) is a simple task management tool. It supports the creation and deletion of tasks.

> **💡 Tip**
>
> The message.js in the /shared directory of this application is a wrapper around the underlying communication API process, and at this stage it is recommended that developers refer to the usage in the sample application for emulation.

## Coverage Scenes

- Full communication including Device App, Settings App, Side Service
  - For the communication method, please refer to [Overall Architecture - Communication Relationships](https://docs.zepp.com/docs/guides/architecture/arc/)
- Device App
  - `SCROLL_LIST` widget
- Settings App
  - Building pages with UI components
  - Settings Storage API
- Side Service
  - Settings Storage API

## Description

Users add/delete tasks on mobile.

[Image: toDoList]

[Image: addToDo]

Tasks are synchronized in "Device Application", click "Add" button in the upper left corner of Device Application to generate a random number of tasks, and click "Device Application" task item to delete the current task.

[Image: toDoList.jpeg]

---
