---
title: ACL GETUSER
slug: commands/acl-getuser
description: Lists the ACL rules of a user.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/acl-getuser.md
---
<ul class="meta-strip"><li>Since 6.0.0</li><li>Server</li><li>Complexity: O(N). Where N is the number of password, command and pattern rules that the user has.</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>ACL GETUSER</b> username</div>


The command returns all the rules defined for an existing ACL user.

Specifically, it lists the user's ACL flags, password hashes, commands, key patterns, channel patterns (Added in version 6.2), selectors (Added in version 7.0), databases (Added in version 9.1) and roles (Added in version 9.2).
Additional information may be returned in the future if more metadata is added to the user.

Command rules are always returned in the same format as the one used in the [`ACL SETUSER`](/commands/acl-setuser/) command.
Before version 7.0, keys and channels were returned as an array of patterns, however in version 7.0 later they are now also returned in same format as the one used in the `ACL SETUSER` command.
Note: This description of command rules reflects the user's effective permissions, so while it may not be identical to the set of rules used to configure the user, it is still functionally identical.

Selectors are listed in the order they were applied to the user, and include information about commands, key patterns, channel patterns, and database permissions.

Roles are listed in the order they were assigned to the user.
The commands, keys, channels, databases and selectors fields only describe the user's own rules, not the permissions the user gets from its roles.
Use [`ACL GETROLE`](/commands/acl-getrole/) to inspect the rules of a role, and [`ACL DRYRUN`](/commands/acl-dryrun/) to check the effective permissions of a user.

## Reply

One of the following:

* Map of ACL rule definitions for the user.
* Null: if user does not exist.

## Examples

Here's an example configuration for a user

```
127.0.0.1:6379> ACL SETUSER sample on nopass +GET allkeys &* (+SET ~key2)
"OK"
127.0.0.1:6379> ACL GETUSER sample
1) "flags"
2) 1) "on"
   2) "nopass"
3) "passwords"
4) (empty array)
5) "commands"
6) "-@all +get"
7) "keys"
8) "~*"
9) "channels"
10) "&*"
11) "databases"
12) "alldbs"
13) "selectors"
14) 1) 1) "commands"
       2) "-@all +set"
       3) "keys"
       4) "~key2"
       5) "channels"
       6) ""
       7) "databases"
       8) "alldbs"
15) "roles"
16) (empty array)
```

## History

| Version | Change |
|---|---|
| 6.2.0 | Added Pub/Sub channel patterns. |
| 7.0.0 | Added selectors and changed the format of key and channel patterns from a list to their rule representation. |
| 9.1.0 | Added database permission rules. |
| 9.2.0 | Added roles. |


---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/acl-getuser.md">valkey-doc/commands/acl-getuser.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/acl-getuser.json">valkey/src/commands/acl-getuser.json</a>.</p>
