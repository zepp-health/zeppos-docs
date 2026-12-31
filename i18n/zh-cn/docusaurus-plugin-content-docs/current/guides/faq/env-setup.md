# 环境安装常见问题

## 中国大陆地区 zeus-cli 安装不成功

请先确认已安装 Node.js >= 18.0.0（LTS，可执行 `node -v` 检查）。由于中国大陆地区网络访问限制，若执行 `npm i @zeppos/zeus-cli -g` 失败，可改用 npmmirror 镜像源安装：

```sh
npm i @zeppos/zeus-cli -g --registry=https://registry.npmmirror.com
```
