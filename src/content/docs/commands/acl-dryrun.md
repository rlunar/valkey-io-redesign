---
title: ACL DRYRUN
slug: commands/acl-dryrun
description: Simulates the execution of a command by a user, without executing the command.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/acl-dryrun.md
---
<ul class="meta-strip"><li>Since 7.0.0</li><li>Server</li><li>Complexity: O(1).</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>ACL DRYRUN</b> username command [arg [arg ...]]</div>


Simulate the execution of a given command by a given user.
This command can be used to test the permissions of a given user without having to enable the user or cause the side effects of running the command.

## Reply

Any of the following:

* `OK` on success.
* String: an error describing why the user can't execute the command.

## Examples

```
127.0.0.1:6379> ACL SETUSER VIRGINIA +SET ~*
"OK"
127.0.0.1:6379> ACL DRYRUN VIRGINIA SET foo bar
"OK"
127.0.0.1:6379> ACL DRYRUN VIRGINIA GET foo
"User VIRGINIA has no permissions to run the 'get' command"
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/acl-dryrun.md">valkey-doc/commands/acl-dryrun.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/acl-dryrun.json">valkey/src/commands/acl-dryrun.json</a>.</p>
