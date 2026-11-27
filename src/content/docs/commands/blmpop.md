---
title: BLMPOP
slug: commands/blmpop
description: Pops the first element from one of multiple lists. Blocks until an element is available otherwise. Deletes the list if the last element was popped.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/blmpop.md
---
<ul class="meta-strip"><li>Since 7.0.0</li><li>List</li><li>Complexity: O(N+M) where N is the number of provided keys and M is the number of elements returned.</li><li>ACL: @blocking @list @slow @write</li></ul>

<div class="syntax"><b>BLMPOP</b> timeout numkeys key [key ...] &lt;LEFT | RIGHT&gt; [COUNT count]</div>


`BLMPOP` is the blocking variant of [`LMPOP`](/commands/lmpop/).

When any of the lists contains elements, this command behaves exactly like `LMPOP`.
When used inside a [`MULTI`](/commands/multi/)/[`EXEC`](/commands/exec/) block, this command behaves exactly like `LMPOP`.
When all lists are empty, Valkey will block the connection until another client pushes to it or until the `timeout` (a double value specifying the maximum number of seconds to block) elapses.
A `timeout` of zero can be used to block indefinitely.

See [`LMPOP`](/commands/lmpop/) for more information.

## Reply

One of the following:

* Null: when no element could be popped and the _timeout_ is reached.
* Two-element array with the first element being the name of the key from which elements were popped, and the second element being an array of the popped elements.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/blmpop.md">valkey-doc/commands/blmpop.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/blmpop.json">valkey/src/commands/blmpop.json</a>.</p>
