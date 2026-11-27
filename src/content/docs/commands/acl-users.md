---
title: ACL USERS
slug: commands/acl-users
description: Lists all ACL users.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/acl-users.md
---
<ul class="meta-strip"><li>Since 6.0.0</li><li>Server</li><li>Complexity: O(N). Where N is the number of configured users.</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>ACL USERS</b></div>


The command shows a list of all the usernames of the currently configured
users in the Valkey ACL system. Roles are not included, use
[`ACL ROLES`](/commands/acl-roles/) to list them.

## Reply

Array of existing ACL users.

## Examples

```
127.0.0.1:6379> ACL USERS
1) "anna"
2) "antirez"
3) "default"
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/acl-users.md">valkey-doc/commands/acl-users.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/acl-users.json">valkey/src/commands/acl-users.json</a>.</p>
