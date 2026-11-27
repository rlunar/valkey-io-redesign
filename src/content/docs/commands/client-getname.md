---
title: CLIENT GETNAME
slug: commands/client-getname
description: Returns the name of the connection.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/client-getname.md
---
<ul class="meta-strip"><li>Since 2.6.9</li><li>Connection</li><li>Complexity: O(1)</li><li>ACL: @connection @slow</li></ul>

<div class="syntax"><b>CLIENT GETNAME</b></div>


The `CLIENT GETNAME` returns the name of the current connection as set by [`CLIENT SETNAME`](/commands/client-setname/). Since every new connection starts without an associated name, if no name was assigned a null bulk reply is returned.

## Reply

One of the following:

* String: the connection name of the current connection.
* Null: the connection name was not set.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/client-getname.md">valkey-doc/commands/client-getname.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/client-getname.json">valkey/src/commands/client-getname.json</a>.</p>
