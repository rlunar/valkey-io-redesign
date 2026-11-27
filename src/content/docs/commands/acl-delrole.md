---
title: ACL DELROLE
slug: commands/acl-delrole
description: Deletes one or more ACL roles. Fails if any role is assigned to a user.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/acl-delrole.md
---
<ul class="meta-strip"><li>Since 9.2.0</li><li>Server</li><li>Complexity: O(N). Where N is the number of roles to delete.</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>ACL DELROLE</b> rolename [rolename ...]</div>


Delete all the specified ACL roles.
A role cannot be deleted while it is assigned to a user: if any of the specified roles is still held by a user, the command returns an error and no role is deleted.
Use the `resetroles` or `role=` rules of [`ACL SETUSER`](/commands/acl-setuser/) to remove the role from its users first.
The users holding a role are listed by [`ACL GETROLE`](/commands/acl-getrole/).

The list of roles may include role names that do not exist, in such case no operation is performed for the non existing roles.

## Examples

```
127.0.0.1:6379> ACL DELROLE reader
(error) ERR Role 'reader' is assigned to one or more users. Remove it from them first.
127.0.0.1:6379> ACL SETUSER alice resetroles
OK
127.0.0.1:6379> ACL DELROLE reader nosuchrole
(integer) 1
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/acl-delrole.md">valkey-doc/commands/acl-delrole.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/acl-delrole.json">valkey/src/commands/acl-delrole.json</a>.</p>
