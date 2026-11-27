---
title: CLIENT CACHING
slug: commands/client-caching
description: Instructs the server whether to track the keys in the next request.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/client-caching.md
---
<ul class="meta-strip"><li>Since 6.0.0</li><li>Connection</li><li>Complexity: O(1)</li><li>ACL: @connection @slow</li></ul>

<div class="syntax"><b>CLIENT CACHING</b> &lt;YES | NO&gt;</div>


This command controls the tracking of the keys in the next command executed
by the connection, when tracking is enabled in `OPTIN` or `OPTOUT` mode.
Please check the
[client side caching documentation](/topics/client-side-caching/) for
background information.

When tracking is enabled Valkey, using the [`CLIENT TRACKING`](/commands/client-tracking/) command, it is
possible to specify the `OPTIN` or `OPTOUT` options, so that keys
in read only commands are not automatically remembered by the server to
be invalidated later. When we are in `OPTIN` mode, we can enable the
tracking of the keys in the next command by calling `CLIENT CACHING yes`
immediately before it. Similarly when we are in `OPTOUT` mode, and keys
are normally tracked, we can avoid the keys in the next command to be
tracked using `CLIENT CACHING no`.

Basically the command sets a state in the connection, that is valid only
for the next command execution, that will modify the behavior of client
tracking.

## Reply

`OK` or an error if the argument is not "yes" or "no".

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/client-caching.md">valkey-doc/commands/client-caching.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/client-caching.json">valkey/src/commands/client-caching.json</a>.</p>
