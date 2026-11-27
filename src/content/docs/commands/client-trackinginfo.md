---
title: CLIENT TRACKINGINFO
slug: commands/client-trackinginfo
description: Returns information about server-assisted client-side caching for the connection.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/client-trackinginfo.md
---
<ul class="meta-strip"><li>Since 6.2.0</li><li>Connection</li><li>Complexity: O(1)</li><li>ACL: @connection @slow</li></ul>

<div class="syntax"><b>CLIENT TRACKINGINFO</b></div>


The command returns information about the current client connection's use of the [server assisted client side caching](/topics/client-side-caching/) feature.

Here's the list of tracking information sections and their respective values:

* **flags**: A list of tracking flags used by the connection. The flags and their meanings are as follows:
  * `off`: The connection isn't using server assisted client side caching.
  * `on`: Server assisted client side caching is enabled for the connection.
  * `bcast`: The client uses broadcasting mode.
  * `optin`: The client does not cache keys by default.
  * `optout`: The client caches keys by default.
  * `caching-yes`: The next command will cache keys (exists only together with `optin`).
  * `caching-no`: The next command won't cache keys (exists only together with `optout`).
  * `noloop`: The client isn't notified about keys modified by itself.
  * `broken_redirect`: The client ID used for redirection isn't valid anymore.
* **redirect**: The client ID used for notifications redirection, or -1 when none.
* **prefixes**: A list of key prefixes for which notifications are sent to the client.

## Reply

Map of tracking information sections and their respective values.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/client-trackinginfo.md">valkey-doc/commands/client-trackinginfo.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/client-trackinginfo.json">valkey/src/commands/client-trackinginfo.json</a>.</p>
