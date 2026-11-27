---
title: COMMAND LIST
slug: commands/command-list
description: Returns a list of command names.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/command-list.md
---
<ul class="meta-strip"><li>Since 7.0.0</li><li>Server</li><li>Complexity: O(N) where N is the total number of commands</li><li>ACL: @connection @slow</li></ul>

<div class="syntax"><b>COMMAND LIST</b> [FILTERBY MODULE module-name | ACLCAT category | PATTERN pattern]</div>


Return an array of the server's command names.

You can use the optional _FILTERBY_ modifier to apply one of the following filters:

 - **MODULE module-name**: get the commands that belong to the module specified by _module-name_.
 - **ACLCAT category**: get the commands in the [ACL category](/topics/acl/#command-categories) specified by _category_.
 - **PATTERN pattern**: get the commands that match the given glob-like _pattern_.

## Reply

Array of command names.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/command-list.md">valkey-doc/commands/command-list.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/command-list.json">valkey/src/commands/command-list.json</a>.</p>
