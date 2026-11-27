---
title: ACL SAVE
slug: commands/acl-save
description: Saves the effective ACL rules in the configured ACL file.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/acl-save.md
---
<ul class="meta-strip"><li>Since 6.0.0</li><li>Server</li><li>Complexity: O(N). Where N is the number of configured users.</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>ACL SAVE</b></div>


When Valkey is configured to use an ACL file (with the `aclfile` configuration
option), this command will save the currently defined ACLs from the server memory to the ACL file.

## Reply

`OK`.

The command may fail with an error for several reasons: if the file cannot be written or if the server is not configured to use an external ACL file.

## Examples

```
127.0.0.1:6379> ACL SAVE
OK
127.0.0.1:6379> ACL SAVE
(error) ERR There was an error trying to save the ACLs. Please check the server logs for more information
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/acl-save.md">valkey-doc/commands/acl-save.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/acl-save.json">valkey/src/commands/acl-save.json</a>.</p>
