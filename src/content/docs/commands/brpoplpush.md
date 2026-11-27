---
title: BRPOPLPUSH
slug: commands/brpoplpush
description: Pops an element from a list, pushes it to another list and returns it. Blocks until an element is available otherwise. Deletes the list if the last element was popped.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/brpoplpush.md
---
<ul class="meta-strip"><li>Since 2.2.0</li><li>List</li><li>Complexity: O(1)</li><li>ACL: @blocking @list @slow @write</li></ul>

<div class="syntax"><b>BRPOPLPUSH</b> source destination timeout</div>


`BRPOPLPUSH` is the blocking variant of `RPOPLPUSH`.
When `source` contains elements, this command behaves exactly like `RPOPLPUSH`.
When used inside a `MULTI`/`EXEC` block, this command behaves exactly like `RPOPLPUSH`.
When `source` is empty, Valkey will block the connection until another client
pushes to it or until `timeout` is reached.
A `timeout` of zero can be used to block indefinitely.

See `RPOPLPUSH` for more information.

## Pattern: Reliable queue

Please see the pattern description in the `RPOPLPUSH` documentation.

## Pattern: Circular list

Please see the pattern description in the `RPOPLPUSH` documentation.

## Alternative

`BLMOVE` with the `RIGHT` and `LEFT` arguments.

## Reply

One of the following:

* String: the element being popped from _source_ and pushed to _destination_.
* Null: the timeout is reached.

## History

| Version | Change |
|---|---|
| 6.0.0 | `timeout` is interpreted as a double instead of an integer. |


---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/brpoplpush.md">valkey-doc/commands/brpoplpush.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/brpoplpush.json">valkey/src/commands/brpoplpush.json</a>.</p>
