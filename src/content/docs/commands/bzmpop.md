---
title: BZMPOP
slug: commands/bzmpop
description: Removes and returns a member by score from one or more sorted sets. Blocks until a member is available otherwise. Deletes the sorted set if the last element was popped.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/bzmpop.md
---
<ul class="meta-strip"><li>Since 7.0.0</li><li>Sorted Set</li><li>Complexity: O(K) + O(M*log(N)) where K is the number of provided keys, N being the number of elements in the sorted set, and M being the number of elements popped.</li><li>ACL: @blocking @slow @sortedset @write</li></ul>

<div class="syntax"><b>BZMPOP</b> timeout numkeys key [key ...] &lt;MIN | MAX&gt; [COUNT count]</div>


`BZMPOP` is the blocking variant of `ZMPOP`.

When any of the sorted sets contains elements, this command behaves exactly like `ZMPOP`.
When used inside a `MULTI`/`EXEC` block, this command behaves exactly like `ZMPOP`.
When all sorted sets are empty, Valkey will block the connection until another client adds members to one of the keys or until the `timeout` (a double value specifying the maximum number of seconds to block) elapses.
A `timeout` of zero can be used to block indefinitely.

See `ZMPOP` for more information.

## Reply

One of the following:

* Null: when no element could be popped.
* Two-element array with the first element being the name of the key from which elements were popped, and the second element is an array of the popped elements. Every entry in the elements array is also an array that contains the member and its score.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/bzmpop.md">valkey-doc/commands/bzmpop.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/bzmpop.json">valkey/src/commands/bzmpop.json</a>.</p>
