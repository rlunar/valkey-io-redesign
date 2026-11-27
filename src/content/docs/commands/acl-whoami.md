---
title: ACL WHOAMI
slug: commands/acl-whoami
description: Returns the authenticated username of the current connection.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/acl-whoami.md
---
<ul class="meta-strip"><li>Since 6.0.0</li><li>Server</li><li>Complexity: O(1)</li><li>ACL: @slow</li></ul>

<div class="syntax"><b>ACL WHOAMI</b></div>


Return the username the current connection is authenticated with.
New connections are authenticated with the "default" user. They
can change user using [`AUTH`](/commands/auth/).

## Reply

String: the username of the current connection.

## Examples

```
127.0.0.1:6379> ACL WHOAMI
"default"
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/acl-whoami.md">valkey-doc/commands/acl-whoami.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/acl-whoami.json">valkey/src/commands/acl-whoami.json</a>.</p>
