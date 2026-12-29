---
title: Keys and logins
description: Add a key to your requests to see how much you use, and let people log in to your site with their CommunityDragon account.
order: 75
---

# Keys and logins

The files need no key and no account, and that stays so. An account on [account.communitydragon.org](https://account.communitydragon.org/) gives you two extra things, both free: keys that count your requests, and "Log in with CommunityDragon" for your own site. You make them on [developer.communitydragon.org](https://developer.communitydragon.org/).

## Count your requests with a key

Make a key under [Keys](https://developer.communitydragon.org/keys) and add it to an address:

```text
https://raw.communitydragon.org/latest/content-metadata.json?key=cdk_…
```

Or send it as a header, which keeps it out of your logs:

```js
const response = await fetch("https://raw.communitydragon.org/latest/content-metadata.json", {
  headers: { Authorization: `Bearer ${process.env.CDRAGON_KEY}` },
});
```

The overview page then shows how many requests you made, per day, per key and per site. It counts the requests that reach our servers. A file that Cloudflare still has from an earlier request is sent from there and is not counted.

A key does not make anything faster and opens no other files. Use one per project, so that you can delete one without breaking the others.

A key in the code of a web page can be read by everybody who opens the page. Keep it on your server. In a browser, leave it out: the files work without it.

## Let people log in with CommunityDragon

People use the account they already have, or make one with an e-mail address, Discord or KOOK. Your site never sees a password. It is plain OpenID Connect, so any library for that works.

1. Make an app under [Apps](https://developer.communitydragon.org/apps) and fill in the address people come back to after they log in. It has to be exactly the address your code uses.
2. You get a client id. An app with a server also gets a secret, which stays on that server.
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

The [guide](https://developer.communitydragon.org/guide) has the same for Node, Python and pages without a server, and a button you can copy.

### What you get

You only get what you ask for in the scope, and only after the person agrees.

| Scope | Gives you | |
| --- | --- | --- |
| `openid` | `sub` | The account number. It never changes, so save this one |
| `profile` | `name` | The name they chose. They can change it |
| `email` | `email`, `email_verified` | Their address. Somebody who signed up with Discord or KOOK may have none |
| `offline_access` | `refresh_token` | Keeps them logged in without asking again |

People see the apps they use on their account page, and can remove one there. The next time they log in, they are asked again.
