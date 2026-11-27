---
title: FUNCTION FLUSH
slug: commands/function-flush
description: Deletes all libraries and functions.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/function-flush.md
---
<ul class="meta-strip"><li>Since 7.0.0</li><li>Scripting and Functions</li><li>Complexity: O(N) where N is the number of functions deleted</li><li>ACL: @scripting @slow @write</li></ul>

<div class="syntax"><b>FUNCTION FLUSH</b> [ASYNC | SYNC]</div>


Deletes all the libraries.

Unless called with the optional mode argument, the `lazyfree-lazy-user-flush` configuration directive sets the effective behavior. Valid modes are:

* `ASYNC`: Asynchronously flush the libraries.
* `!SYNC`: Synchronously flush the libraries.

For more information please refer to [Introduction to Valkey Functions](/topics/functions-intro/).

## Reply

`OK`.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/function-flush.md">valkey-doc/commands/function-flush.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/function-flush.json">valkey/src/commands/function-flush.json</a>.</p>
