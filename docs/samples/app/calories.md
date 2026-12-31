# Calories

## Introduction

[Calories - https://github.com/zepp-health/zeppos-samples/tree/main/application/3.0/calories](https://github.com/zepp-health/zeppos-samples/tree/main/application/3.0/calories) (`API_LEVEL 3.0+`) is an application that reads the calorie data consumed on the watch for the day and calculates how much food is equivalent.

:::tip Multi-screen & newer patterns
When adapting this sample for new devices, wrap widget coordinates and sizes with `px()` from `@zos/utils`. You can also refer to [FetchAPI](./fetchAPI.md) and [ToDoList](./toDoList.md).
:::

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

![caloriesHome](/img/sample/app/caloriesHome.jpg)

Click the button at the bottom of the page to switch between different foods, and there are 10 different foods built into the app to choose from.

![caloriesFoodList](/img/sample/app/caloriesFoodList.jpg)

Add Widget and Shortcut cards.

![caloriesFoodCard](/img/sample/app/shortcutCards.png)
