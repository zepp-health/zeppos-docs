---
sidebar_label: 字体
---

# 字体

Zepp OS 使用 Noto Sans、Zepp OS Number 和 Zepp OS Number Condensed 三套字体，应根据文本类型和使用场景选择。

- Noto Sans
- Zepp OS Number
- Zepp OS Number Condensed

![字体](/img/design/v6/86c8a68a9f04.webp)

**Noto Sans**

Noto Sans 是系统默认字体，提供 Regular 和 Medium 两种字重，适用于标题、正文、标签和辅助信息等通用文本。Regular 用于正文和辅助信息，Medium 用于标题或需要强调的短文本。

![字体](/img/design/v6/ebda40b861be.webp)

**Zepp OS Number**

Zepp OS Number 是关键数字字体，提供 Regular 和 Bold 两种字重，适用于心率、步数等健康与活动数据。仅用于数字及其单位、符号，不用于标题或长文本。

![字体](/img/design/v6/f565ab78f625.webp)

![字体](/img/design/v6/48fcc6d9c4e1.webp)

> ① 心率应用中的心率数值，使用 Zepp OS Number 字体
> 
> ② 今日活动应用中的步数数值，使用 Zepp OS Number 字体

**Zepp OS Number Condensed**

Zepp OS Number Condensed 是窄体数字字体，提供 Regular 和 Bold 两种字重，适用于运动过程中空间受限、需要并列展示或快速扫读的关键数据，如配速、距离和时长。仅在需要提高单位空间信息承载量时使用，不应仅以“运动场景”作为选用依据。

![字体](/img/design/v6/7d4533b1afb3.webp)

![字体](/img/design/v6/5ffa82d06576.webp)

> ① 运动过程中，数据类信息使用 Zepp OS Number Condensed 字体，以实现更清晰的数值识别与信息强化。
> 
> ② 运动完成后，使用 Zepp OS Number Condensed 字体，强化用户对关键结果的关注

## 字号
Zepp OS 支持系统显示的字号调节，共包括 6 档不同级别的选项，以满足用户对文本显示偏好的个性化需求。

以下数值以 480 × 480 px、323 ppi 的圆形屏幕为参考。其他尺寸和像素密度的设备应调用对应的字体样式与适配规则。

| 文本样式 | xSmall | Small | Default | Medium | Large | xLarge |
|-|-|-|-|-|-|-|
| 辅助文本 2（caption2） | 20 | 22 | 24 | 26 | 29 | 31 |
| 辅助文本 1（caption1） | 22 | 25 | 28 | 31 | 34 | 36 |
| 副标题（subtitle） | 26 | 29 | 32 | 35 | 38 | 42 |
| 正文（body） | 29 | 32 | 36 | 40 | 43 | 47 |
| 二级标题（title2） | 32 | 36 | 40 | 44 | 48 | 52 |
| 大标题（largeTitle） | 41 | 43 | 48 | 53 | 58 | 62 |

## 行高

为保证多语言文本完整显示并保持一致的阅读节奏，Noto Sans 的行高按文字系统所需的垂直空间分为三类。

① 常规高度文字  行高 = 字号 × 1.16

此类语言字形结构接近英语，包含使用拉丁字母（不含越南语）、希腊字母、西里尔字母、希伯来文、亚美尼亚文和格鲁吉亚文。

② 需扩展行高的文字  行高 = 字号 × 1.32

字形较高，需要额外的垂直空间，例如阿拉伯语、印地语、泰语和越南语。

③ 中日韩文字（CJK）  行高 = 字号 × 1.25

适用于中文、日文和韩文。

- 当前支持语言的分类详情见下表：

| 类别 | 语言 | 字体行高 |
|-|-|-|
| 常规高度文字 | 英语、西班牙语、德语、法语、意大利语、葡萄牙语  （巴西/葡萄牙）、荷兰语、匈牙利语、捷克语、波兰语、斯洛伐克语、土耳其语、俄语、乌克兰语、塞尔维亚语、希伯来语、罗马尼亚语 | 116% |
| 需扩展行高的文字 | 阿拉伯语、印地语、泰语、越南语 | 132% |
| 中日韩文字（CJK） | 简体中文、繁体中文（中国香港）、繁体中文（中国台湾）、日语、韩语 | 125% |

![字体](/img/design/v6/a98ad0514547.webp)

- Zepp OS Number 和 Zepp OS Number Condensed 在单行数字展示时，行高设为字号 × 1.00。包含单位、上标或与其他字体混排时，应根据实际字形检查上下边缘，避免裁切。

![字体](/img/design/v6/10dec355ceb5.webp)

Zepp OS 相关字体资源下载请查看：[字体资源](../download.md#字体)。
