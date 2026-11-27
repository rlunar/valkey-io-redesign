---
title: BLMOVE
slug: commands/blmove
description: Pops an element from a list, pushes it to another list and returns it. Blocks until an element is available otherwise. Deletes the list if the last element was moved.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/blmove.md
---
<ul class="meta-strip"><li>Since 6.2.0</li><li>List</li><li>Complexity: O(1)</li><li>ACL: @blocking @list @slow @write</li></ul>

<div class="syntax"><b>BLMOVE</b> source destination &lt;LEFT | RIGHT&gt; &lt;LEFT | RIGHT&gt; timeout</div>


`BLMOVE` is the blocking variant of [`LMOVE`](/commands/lmove/).
When `source` contains elements, this command behaves exactly like `LMOVE`.
When used inside a [`MULTI`](/commands/multi/)/[`EXEC`](/commands/exec/) block, this command behaves exactly like `LMOVE`.
When `source` is empty, Valkey will block the connection until another client
pushes to it or until `timeout` (a double value specifying the maximum number of seconds to block) is reached.
A `timeout` of zero can be used to block indefinitely.

This command comes in place of the now deprecated [`BRPOPLPUSH`](/commands/brpoplpush/). Doing
`BLMOVE RIGHT LEFT` is equivalent.

See [`LMOVE`](/commands/lmove/) for more information.

## Pattern: Reliable queue

Please see the pattern description in the `LMOVE` documentation.

## Pattern: Circular list

Please see the pattern description in the `LMOVE` documentation.

## Reply

One of the following:

* String: the element being popped from the _source_ and pushed to the _destination_.
* Null: the operation timed-out

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/blmove.md">valkey-doc/commands/blmove.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/blmove.json">valkey/src/commands/blmove.json</a>.</p>
