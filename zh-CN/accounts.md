---
title: 密钥和登录
description: 在请求里加上密钥，查看自己的用量；让用户用 CommunityDragon 账号登录你的网站。
order: 75
---

# 密钥和登录

下载文件不需要密钥，也不需要账号，以后也一样。在 [account.communitydragon.org](https://account.communitydragon.org/) 注册账号后，可以多用两个功能，都是免费的：统计请求次数的密钥，以及给你自己的网站加上“使用 CommunityDragon 登录”。两者都在 [developer.communitydragon.org](https://developer.communitydragon.org/) 上创建。

## 用密钥统计请求次数

在[密钥](https://developer.communitydragon.org/keys)页面创建一个，然后加到地址后面：

```text
https://raw.communitydragon.org/latest/content-metadata.json?key=cdk_…
```

也可以放在请求头里，这样密钥不会出现在日志中：

```js
const response = await fetch("https://raw.communitydragon.org/latest/content-metadata.json", {
  headers: { Authorization: `Bearer ${process.env.CDRAGON_KEY}` },
});
```

之后就能在概览页面上看到每天、每个密钥、每个网站的请求次数。这里只统计到达我们服务器的请求。如果 Cloudflare 上还留着之前请求过的文件，就会直接从那里发送，不计入次数。

密钥不会让下载变快，也不会多开放任何文件。建议每个项目用一个密钥，这样删除其中一个时不会影响其他项目。

写在网页代码里的密钥，任何打开网页的人都能看到。请把它放在自己的服务器上。在浏览器里读取文件时不用加密钥，一样能用。

## 让用户用 CommunityDragon 登录

用户可以用已有的账号登录，也可以用邮箱、Discord 或 KOOK 注册一个。你的网站不会接触到密码。登录采用标准的 OpenID Connect，支持它的库都能用。

1. 在[应用](https://developer.communitydragon.org/apps)页面创建一个应用，填写用户登录后返回的地址。它必须和代码里用的地址完全一致。
2. 你会得到一个 client id。有服务器的应用还会得到一个 secret，请只保存在服务器上。
3. 把它们和 `https://oauth.communitydragon.org` 这个地址一起交给你使用的库，其余的它会自己找到。

以 [Auth.js](https://authjs.dev/) 为例，全部代码就是这些：

```ts
import NextAuth from "next-auth";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    {
      id: "communitydragon",
      name: "CommunityDragon",
      type: "oidc",
      issuer: "https://oauth.communitydragon.org",
      clientId: "YOUR_CLIENT_ID",
      clientSecret: process.env.CDRAGON_SECRET,
      authorization: { params: { scope: "openid profile email" } },
    },
  ],
});
```

[指南](https://developer.communitydragon.org/guide)里还有 Node、Python 和没有服务器的网页的写法，以及可以直接复制的按钮。

### 能得到什么

你只会得到在 scope 里请求的内容，而且要等用户同意之后。

| Scope | 返回的字段 | |
| --- | --- | --- |
| `openid` | `sub` | 账号编号，永远不变，请保存这一个 |
| `profile` | `name` | 用户自己起的名字，可以修改 |
| `email` | `email`、`email_verified` | 邮箱地址。用 Discord 或 KOOK 注册的用户可能没有 |
| `offline_access` | `refresh_token` | 不用再次询问就能保持登录 |

用户可以在自己的账号页面看到用过的应用，也可以在那里移除。移除后再次登录时，会重新询问是否同意。
