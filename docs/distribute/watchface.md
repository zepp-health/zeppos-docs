---
title: How to submit a Watchface
sidebar_position: 1
sidebar_label: How to submit a Watchface
---

## Operation Process

![watchface_process](/img/docs/distribute/watchface_process_en.png)

:::info
Before publishing a watchface, complete account setup and developer onboarding in [Become a Zepp OS Developer](../guides/become-developer.md).
:::

## Prerequisites For Publishing Watchface
Zepp OS supports **two watchface development modes**: visual design with the online [Watchface Maker](../guides/tools/watchface/index.md) or custom code development using `WatchFace()` and Zeus CLI ([Watchface Quick Start](../watchface/watchface-quick-start.mdx)).

- You have prepared the watchface `.zab` package (exported from Watchface Maker or built with `zeus build`) that meets the following requirements:
  - The watchface name is not already used by another watchface you created.
  - The `appId` in the package must match the `appId` specified on the watchface release page.
- You will need to prepare the following information in advance.

  | Preparation Items | Description |
  | --- | --- |
  | Paid status | Free or paid (paid watchfaces are available only to existing certified corporate developers in Mainland China; new paid watchface enterprise onboarding is currently paused; see [Submitting Paid Mini Programs or Watchfaces](../guides/faq/paid-app.md)). |
  | Country and region | You need to determine in advance the country and region where the watchface will be published. |

## Configure Basic Watchface Information
- **Online Watchface Maker**: Watchfaces created in Watchface Maker automatically appear under Zepp Console -> Application Services -> Watchface.
- **Code-based Watchface**: Create a watchface entry in Zepp Console -> Application Services -> Watchface to obtain an `appId`, configure it in `app.json`, and build the `.zab` package with `zeus build`.
- Once your watchface `.zab` package is ready, select the watchface you want to publish and click **Submit**.

  ![watchface_submit](/img/docs/distribute/watchface_submit_en.png)

- On the watchface release page, fill in the basic information, including paid status, country/region, watchface package, supported devices, category, and languages.

  ![watchface_information](/img/docs/distribute/watchface_information_en.png)

### AppId
The `appId` is the unique identifier for the watchface. It is assigned automatically when Watchface Maker exports the `.zab` package; for code-based watchfaces, register an entry in Developer Console to obtain an `appId` and match it in `app.json`.

### Paid Status
Specify whether the watchface is free or paid. Paid watchfaces require selecting a price tier and are restricted to specific countries/regions outside Mainland China. Only certified corporate developers in Mainland China can submit paid watchfaces via the official channel (new paid watchface enterprise onboarding is currently paused); see [Submitting Paid Mini Programs or Watchfaces](../guides/faq/paid-app.md).

### Country
Please select the country where you want your watchface to be listed.

![watchface_country](/img/docs/distribute/watchface_country_en.png)

### Developer
Display your account nickname, the entrance of nickname modification is Account Center->Account Information->Nickname. After the nickname modification, if you launch any review again and the review is passed, the nickname will be updated in the watchface store.
###  Watchface Package
Upload of the watchface ZAB package, the appId in the package should be the same as the appId of the current page.

### Support Devices
After uploading the watchface ZAB package, the name of the supported devices will be automatically recognized and filled in.

### Watchface Category
Choose the right type according to the watchface characteristics

![watchface_category](/img/docs/distribute/watchface_category_en.png)

### Language
Select the languages supported by your app and fill in the watchface name, watchface details, watchface preview image.

![watchface_language](/img/docs/distribute/watchface_language_en.png)

## Submit For Review
- Once all information is confirmed, click the **Submit for Approval** button to initiate the review.

  ![watchface_submit_audit](/img/docs/distribute/watchface_submit_audit_en.png)

- After successful submission, you can check the review status of the watchface in the watchface list，the review time is generally 1~5 working days, please wait patiently.

  ![watchface_audit_status](/img/docs/distribute/watchface_audit_status_en.png)

- If the review does not pass, you can check the reason or select **Edit** to revise and resubmit.

  ![watchface_unapproved](/img/docs/distribute/watchface_unapproved_en.png)

- Approved watchfaces can also be updated with new features or fixes by selecting **Update** and incrementing the version.

  ![watchface_approved](/img/docs/distribute/watchface_approved_en.png)



