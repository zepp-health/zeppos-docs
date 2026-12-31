---
title: 模拟器在4K屏幕的异常解决
---

:::info 仅适用于旧版 v1 模拟器
该高 DPI 缩放处理方案适用于旧版 v1 模拟器。日常开发推荐前往 [模拟器下载](../tools/simulator/download.md) 使用 v2+ 版本，或查阅 [模拟器常见问题](./simulator-faq.md)。
:::

## windows 版本手表模拟器在 4K 屏上点击区域异常处理

1. 在安装目录下找到 qemu-system-arm.exe（simulator\resources\firmware\qemu_win） 右击打开属性
2. 在兼容性一栏中点击按钮 “更改高 DPI 设置”
3. 在打开的窗口中选中 “替代高 DPI 缩放行为” 并选择执行缩放为 “系统” 即可解决

![simu44k-z](/img/docs/guides/faq/simulator/simu44k-z.png)
