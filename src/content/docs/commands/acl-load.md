---
title: ACL LOAD
slug: commands/acl-load
description: Reloads the rules from the configured ACL file.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/acl-load.md
---
<ul class="meta-strip"><li>Since 6.0.0</li><li>Server</li><li>Complexity: O(N). Where N is the number of configured users.</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>ACL LOAD</b></div>


When Valkey is configured to use an ACL file (with the `aclfile` configuration
option), this command will reload the ACLs from the file, replacing all
the current ACL rules with the ones defined in the file. The command makes
sure to have an *all or nothing* behavior, that is:

* If every line in the file is valid, all the ACLs are loaded.
* If one or more line in the file is not valid, nothing is loaded, and the old ACL rules defined in the server memory continue to be used.

## Reply

`OK` on success.

The command may fail with an error for several reasons: if the file is not readable, if there is an error inside the file, and in such cases, the error will be reported to the user in the error.

Finally, the command will fail if the server is not configured to use an external ACL file.

## Examples

```
127.0.0.1:6379> ACL LOAD
OK
```

```
127.0.0.1:6379> ACL LOAD
(error) ERR /tmp/foo:1: Unknown command or category name in ACL...
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/acl-load.md">valkey-doc/commands/acl-load.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/acl-load.json">valkey/src/commands/acl-load.json</a>.</p>
