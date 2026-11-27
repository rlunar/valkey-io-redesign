---
title: ECHO
slug: commands/echo
description: Returns the given string.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/echo.md
---
<ul class="meta-strip"><li>Since 1.0.0</li><li>Connection</li><li>Complexity: O(1)</li><li>ACL: @connection @fast</li></ul>

<div class="syntax"><b>ECHO</b> message</div>


Returns `message`.

## Reply

String: the given string.

## Examples

```
127.0.0.1:6379> ECHO "Hello World!"
"Hello World!"
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/echo.md">valkey-doc/commands/echo.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/echo.json">valkey/src/commands/echo.json</a>.</p>
