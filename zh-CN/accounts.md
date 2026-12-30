---
title: 密钥和登录
description: 在请求里加上密钥，查看自己的用量；让用户用 CommunityDragon 账号登录你的网站。
order: 75
---

# 密钥和登录

下载文件不需要密钥，也不需要账号，以后也一样。在 [account.communitydragon.org](https://account.communitydragon.org/) 注册账号后，可以多用两个功能，都是免费的：统计请求次数的密钥，以及给你自己的网站加上“使用 CommunityDragon 登录”。两者都在 [developer.communitydragon.org](https://developer.communitydragon.org/) 上创建。

## 用密钥统计请求次数

在[文件密钥](https://developer.communitydragon.org/files/keys)页面创建一个，然后加到地址后面：

```text
https://raw.communitydragon.org/latest/content-metadata.json?key=cdk_…
```

之后就能在[分析](https://developer.communitydragon.org/analytics/files)页面看到你的请求：次数、流量、请求了哪些文件、来自哪些网站和国家或地区，以及哪些文件未找到。新的请求会在两三分钟后显示，最多可以查看最近 30 天。

在我们的所有地址上，文件和 JSON 都可以加上密钥。文件夹页面不计入统计。

密钥不会让下载变快，也不会多开放任何文件，所以被别人看到也没有关系，可以直接写在网页里。建议每个项目用一个密钥，这样就能分别查看。

## 让用户用 CommunityDragon 登录

用户可以用已有的账号登录，也可以用 KOOK 注册一个。你的网站不会接触到密码。登录采用标准的 OpenID Connect，支持它的库都能用。

1. 在[客户端](https://developer.communitydragon.org/oauth/clients)页面创建一个客户端，填写用户登录后返回的地址。它必须和代码里用的地址完全一致。
2. 你会得到一个 client id。在服务器上运行的客户端还会得到一个 secret，请只保存在服务器上。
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

客户端的页面里还有 Node、Python 和没有服务器的网页的写法。更多内容见[开发者文档](https://developer.communitydragon.org/docs/oauth)。

### 能得到什么

你只会得到在 scope 里请求的内容，而且要等用户同意之后。

| Scope | 返回的字段 | |
| --- | --- | --- |
| `openid` | `sub` | 账号编号，永远不变，请保存这一个 |
| `profile` | `name` | 用户自己起的名字，可以修改 |
| `email` | `email`、`email_verified` | 邮箱地址。用 KOOK 注册的用户可能没有 |
| `offline_access` | `refresh_token` | 不用再次询问就能保持登录 |

用户可以在自己的账号页面看到用过的应用，也可以在那里移除。移除后再次登录时，会重新询问是否同意。
