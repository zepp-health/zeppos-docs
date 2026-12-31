# Environment Installation FAQ

## Failed to install zeus-cli in Chinese mainland

Make sure you have Node.js >= 18.0.0 (LTS) installed (`node -v`). Due to network access restrictions in the Chinese mainland, if `npm i @zeppos/zeus-cli -g` fails, try installing with the npmmirror registry:

```sh
npm i @zeppos/zeus-cli -g --registry=https://registry.npmmirror.com
```
