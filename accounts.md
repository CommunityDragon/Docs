---
title: Keys and logins
description: Add a key to your requests to see how much you use, and let people log in to your site with their CommunityDragon account.
order: 75
---

# Keys and logins

The files need no key and no account, and that stays so. An account on [account.communitydragon.org](https://account.communitydragon.org/) gives you two extra things, both free: keys that count your requests, and "Log in with CommunityDragon" for your own site. You make them on [developer.communitydragon.org](https://developer.communitydragon.org/).

## Count your requests with a key

Make a key under [File keys](https://developer.communitydragon.org/files/keys) and add it to an address:

```text
https://raw.communitydragon.org/latest/content-metadata.json?key=cdk_…
```

[Analytics](https://developer.communitydragon.org/analytics/files) then shows your requests: how many, how much data, which files, from which sites and countries, and what was not found. New requests show up after two or three minutes, and you can look back 30 days.

It works for files and JSON on all our addresses. Pages of folders are not counted.

A key does not make anything faster and opens no other files, so it does not matter who sees it. You can use it in a web page. Make one for each project to see them apart.

## Let people log in with CommunityDragon

People use the account they already have, or make one with Discord. Your site never sees a password. It is plain OpenID Connect, so any library for that works.

1. Make a client under [Clients](https://developer.communitydragon.org/oauth/clients) and fill in the address people come back to after they log in. It has to be exactly the address your code uses.
2. You get a client id. A client for a server also gets a secret, which stays on that server.
3. Give both to your library, with the address `https://oauth.communitydragon.org`. It finds everything else by itself.

This is all of it with [Auth.js](https://authjs.dev/):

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

The page of your client has the same for Node, Python and pages without a server. More is in the [docs for developers](https://developer.communitydragon.org/docs/oauth).

### What you get

You only get what you ask for in the scope, and only after the person agrees.

| Scope | Gives you | |
| --- | --- | --- |
| `openid` | `sub` | The account number. It never changes, so save this one |
| `profile` | `name` | The name they chose. They can change it |
| `email` | `email`, `email_verified` | Their address. Somebody who signed up with Discord may have none |
| `offline_access` | `refresh_token` | Keeps them logged in without asking again |

People see the apps they use on their account page, and can remove one there. The next time they log in, they are asked again.
