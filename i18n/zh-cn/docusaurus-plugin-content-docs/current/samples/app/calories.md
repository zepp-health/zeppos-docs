# Calories

## 介绍

[卡路里计算器 - https://github.com/zepp-health/zeppos-samples/tree/main/application/3.0/calories](https://github.com/zepp-health/zeppos-samples/tree/main/application/3.0/calories)（`API_LEVEL 3.0+`）是一款读取手表中当天消耗的卡路里数据，并换算食物当量的工具应用。

:::tip 多机型适配与新范本推荐
适配新机型时请使用 `@zos/utils` 的 `px()` 包裹坐标与字号，也可同时参考 [FetchAPI](./fetchAPI.md) 与 [ToDoList](./toDoList.md)。
:::

## 覆盖场景

- 设备应用
  - `IMG` 图片控件
  - `TEXT` 控件
  - i18n 国际化
  - 页面跳转
  - 跨页面通信
  - 数据持久化
  - `RADIO_GROUP` 单选控件
  - 多款设备适配
- 副屏应用
- 快捷卡片

## 说明

首页显示今天消耗的卡路里数据，及对应的食物消耗量。

![caloriesHome](/img/sample/app/caloriesHome.jpg)

点击页面底部的按钮可以切换不同的食物，应用中内置了 10 种不同的食物可以选择。

![caloriesFoodList](/img/sample/app/caloriesFoodList.jpg)

新增了「副屏应用」和「快捷卡片」

![caloriesFoodCard](/img/sample/app/shortcutCards.png)
