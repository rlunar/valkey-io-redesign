---
title: ACL DELUSER
slug: commands/acl-deluser
description: Deletes ACL users, and terminates their connections.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/acl-deluser.md
---
<ul class="meta-strip"><li>Since 6.0.0</li><li>Server</li><li>Complexity: O(1) amortized time considering the typical user.</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>ACL DELUSER</b> username [username ...]</div>


Delete all the specified ACL users and terminate all the connections that are
authenticated with such users. Note: the special `default` user cannot be
removed from the system, this is the default user that every new connection
is authenticated with. The list of users may include usernames that do not
exist, in such case no operation is performed for the non existing users.

## Reply

Integer: the number of users that were deleted. This number will not always match the number of arguments since certain users may not exist.

## Examples

```
127.0.0.1:6379> ACL DELUSER antirez
(integer) 1
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/acl-deluser.md">valkey-doc/commands/acl-deluser.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/acl-deluser.json">valkey/src/commands/acl-deluser.json</a>.</p>
