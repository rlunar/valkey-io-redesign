---
title: ACL LIST
slug: commands/acl-list
description: Dumps the effective rules in ACL file format.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/acl-list.md
---
<ul class="meta-strip"><li>Since 6.0.0</li><li>Server</li><li>Complexity: O(N). Where N is the number of configured users.</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>ACL LIST</b></div>


The command shows the currently active ACL rules in the Valkey server. Each
line in the returned array defines a different role or user. Lines starting
with `role` describe [roles](/topics/acl/#roles) and are listed first,
followed by the lines starting with `user`. The format is the
same used in the valkey.conf file or the external ACL file, so you can
cut and paste what is returned by the ACL LIST command directly inside a
configuration file if you wish (but make sure to check [`ACL SAVE`](/commands/acl-save/)).
Implicit defaults may be omitted: for example, access to all databases (`alldbs`)
is not shown, while explicit `db=<dbid>` and `resetdbs` rules are shown.

## Reply

Array of strings.

## Examples

```
127.0.0.1:6379> ACL LIST
1) "role reader ~app:* resetchannels -@all +@read"
2) "user alice on #13dc8554575637802eec3c0117f41591a990e1a2d37160018c48c9125063838a resetchannels -@all role=reader"
3) "user antirez on #9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08 ~objects:* &* +@all -@admin -@dangerous"
4) "user default on nopass ~* &* +@all"
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/acl-list.md">valkey-doc/commands/acl-list.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/acl-list.json">valkey/src/commands/acl-list.json</a>.</p>
