---
title: SPOP
slug: commands/spop
description: Returns one or more random members from a set after removing them. Deletes the set if the last member was popped.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/spop.md
---
<ul class="meta-strip"><li>Since 1.0.0</li><li>Set</li><li>Complexity: Without the count argument O(1), otherwise O(N) where N is the value of the passed count.</li><li>ACL: @fast @set @write</li></ul>

<div class="syntax"><b>SPOP</b> key [count]</div>


Removes and returns one or more random members from the set value store at `key`.

This operation is similar to `SRANDMEMBER`, that returns one or more random elements from a set but does not remove it.

By default, the command pops a single member from the set. When provided with
the optional `count` argument, the reply will consist of up to `count` members,
depending on the set's cardinality.

## Reply

One of the following:

* Null: if the key does not exist.
* String: when called without the _count_ argument, the removed member.
* Set: when called with the _count_ argument, the set of removed members.

## Examples

```
127.0.0.1:6379> SADD myset "one"
(integer) 1
127.0.0.1:6379> SADD myset "two"
(integer) 1
127.0.0.1:6379> SADD myset "three"
(integer) 1
127.0.0.1:6379> SPOP myset
"three"
127.0.0.1:6379> SMEMBERS myset
1) "one"
2) "two"
127.0.0.1:6379> SADD myset "four"
(integer) 1
127.0.0.1:6379> SADD myset "five"
(integer) 1
127.0.0.1:6379> SPOP myset 3
1) "one"
2) "four"
3) "five"
127.0.0.1:6379> SMEMBERS myset
1) "two"
```
## Distribution of returned elements

Note that this command is not suitable when you need a guaranteed uniform distribution of the returned elements. For more information about the algorithms used for `SPOP`, look up both the Knuth sampling and Floyd sampling algorithms.

## History

| Version | Change |
|---|---|
| 3.2.0 | Added the `count` argument. |


---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/spop.md">valkey-doc/commands/spop.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/spop.json">valkey/src/commands/spop.json</a>.</p>
