---
title: CLIENT GETREDIR
slug: commands/client-getredir
description: Returns the client ID to which the connection's tracking notifications are redirected.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/client-getredir.md
---
<ul class="meta-strip"><li>Since 6.0.0</li><li>Connection</li><li>Complexity: O(1)</li><li>ACL: @connection @slow</li></ul>

<div class="syntax"><b>CLIENT GETREDIR</b></div>


This command returns the client ID we are redirecting our
[tracking](/topics/client-side-caching/) notifications to. We set a client
to redirect to when using [`CLIENT TRACKING`](/commands/client-tracking/) to enable tracking. However in
order to avoid forcing client libraries implementations to remember the
ID notifications are redirected to, this command exists in order to improve
introspection and allow clients to check later if redirection is active
and towards which client ID.

## Reply

One of the following:

* Integer: `0` when not redirecting notifications to any client.
* Integer: `-1` if client tracking is not enabled.
* Integer: the ID of the client to which notification are being redirected.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/client-getredir.md">valkey-doc/commands/client-getredir.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/client-getredir.json">valkey/src/commands/client-getredir.json</a>.</p>
