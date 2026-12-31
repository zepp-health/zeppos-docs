---
title: Zepp Open Platform (Health & Fitness Data Access)
sidebar_label: Zepp Open Platform Data Access
---

If your external application, web platform, or backend service needs access to **user workout and health data stored in Zepp servers** (such as workouts, sleep, heart rate, HRV, and SpO₂), apply through the **Zepp Open Platform** (`devopen.zepp.com`).

## Choose the Right Platform

Zepp provides separate portals and onboarding flows depending on what you are building:

| Scenario | Portal | Guide |
| -------- | ------ | ----- |
| **Access Zepp server workout & health data** (REST API & Webhooks via OAuth 2.0) | [`devopen.zepp.com`](https://devopen.zepp.com/) | [Zepp Open Platform Docs](https://devopen.zepp.com/docs/getting-started/introduction) |
| **Publish paid Mini Programs or Watchfaces** in the Zepp Store | [`console.zepp.com`](https://console.zepp.com/) | [Corporate Developer Certification](./enterprise-developer.md) |
| **Build free Mini Programs, Watchfaces, or Workout Extensions** using on-watch real-time sensors (`@zos/sensor`) | [`console.zepp.com`](https://console.zepp.com/) | [Become a Zepp OS Developer](../guides/become-developer.md) |

:::info Note
Server-side health & workout data access via the Zepp Open Platform is completely separate from paid Mini Program / Watchface corporate certification. Applying for one does not grant access to the other.
:::

## Available Data

Data syncs from Amazfit wearables through the Zepp App to Zepp servers and is shared with authorized applications **only after explicit OAuth 2.0 user consent**:

- Activities & workout records
- Sleep data
- Heart rate & HRV
- Blood oxygen (SpO₂)
- Basic user profile data

## Application & Onboarding Flow

```mermaid
flowchart LR
  S1["1. Sign In to devopen.zepp.com"] --> S2["2. Apply for Developer Access"]
  S2 --> S3["3. Register App & Get Credentials"]
  S3 --> S4["4. Request Data Permissions"]
  S4 --> S5["5. Integrate OAuth 2.0 & APIs"]
```

1. **Access & Sign In**: Visit [Zepp Open Platform](https://devopen.zepp.com/) (`devopen.zepp.com`) and sign in or register with a Zepp account.
2. **Apply for Open Platform Developer Access**: Click **Apply to Become a Developer**, submit your organization and contact details, accept the developer agreement, and wait for approval. Once approved, the **Admin Center** button becomes available.
3. **Register an Application**: Open **Admin Center → My Apps → Register App** to register your application and obtain your API credentials (`App ID` and `App Secret`).
4. **Apply for Data Access Permissions**: Go to **Data Access**, select your registered application, choose the user data region and required data categories (e.g., workout, sleep, heart rate, user data), describe your data usage scenario, and wait for review approval.
5. **Integrate via OAuth 2.0 & APIs**: Implement OAuth 2.0 user authorization and receive authorized data via REST APIs and Webhooks.

## Official Documentation & Support

- [Zepp Open Platform Overview](https://devopen.zepp.com/docs/getting-started/introduction)
- [Partner Onboarding Guide](https://devopen.zepp.com/docs/getting-started/partner-onboarding)
- [OAuth 2.0 Authorization Overview](https://devopen.zepp.com/docs/authentication/oauth2-overview)
- **Open API Support**: [`open-api-support@zepp.com`](mailto:open-api-support@zepp.com)
