---
title: ACL ROLES
slug: commands/acl-roles
description: Lists all ACL roles.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/acl-roles.md
---
<ul class="meta-strip"><li>Since 9.2.0</li><li>Server</li><li>Complexity: O(N). Where N is the number of configured roles.</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>ACL ROLES</b></div>


The command shows a list of all the names of the currently configured roles in the Valkey ACL system.

## Examples

```
127.0.0.1:6379> ACL ROLES
1) "ops"
2) "reader"
3) "writer"
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/acl-roles.md">valkey-doc/commands/acl-roles.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/acl-roles.json">valkey/src/commands/acl-roles.json</a>.</p>
