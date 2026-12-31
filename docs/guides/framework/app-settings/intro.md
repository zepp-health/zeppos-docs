---
title: Introduction
sidebar_label: Introduction
---

The Settings App runs on Zepp Mobile, has UI interaction capabilities, and supports calls to the [Settings App API](../../../reference/app-settings-api/global.mdx).

It can be attached to both standard Mini Programs and Workout Extensions (`extType: "workout"` + `data-widget`). Changes written to `props.settingsStorage` re-render the Settings UI automatically and emit `'change'` events in the companion Side Service (`app-side`). See [ToDoList](../../../samples/app/toDoList.md).
