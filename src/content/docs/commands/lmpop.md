---
title: LMPOP
slug: commands/lmpop
description: Returns multiple elements from a list after removing them. Deletes the list if the last element was popped.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/lmpop.md
---
<ul class="meta-strip"><li>Since 7.0.0</li><li>List</li><li>Complexity: O(N+M) where N is the number of provided keys and M is the number of elements returned.</li><li>ACL: @list @slow @write</li></ul>

<div class="syntax"><b>LMPOP</b> numkeys key [key ...] &lt;LEFT | RIGHT&gt; [COUNT count]</div>


Pops one or more elements from the first non-empty list key from the list of provided key names.

`LMPOP` and [`BLMPOP`](/commands/blmpop/) are similar to the following, more limited, commands:

- [`LPOP`](/commands/lpop/) or [`RPOP`](/commands/rpop/) which take only one key, and can return multiple elements.
- [`BLPOP`](/commands/blpop/) or [`BRPOP`](/commands/brpop/) which take multiple keys, but return only one element from just one key.

See [`BLMPOP`](/commands/blmpop/) for the blocking variant of this command.

Elements are popped from either the left or right of the first non-empty list based on the passed argument.
The number of returned elements is limited to the lower between the non-empty list's length, and the count argument (which defaults to 1).

## Reply

One of the following:

* Null: if no element could be popped.
* Two-element array with the first element being the name of the key from which elements were popped and the second element being an array of elements.

## Examples

```
127.0.0.1:6379> LMPOP 2 non1 non2 LEFT COUNT 10
(nil)
127.0.0.1:6379> LPUSH mylist "one" "two" "three" "four" "five"
(integer) 5
127.0.0.1:6379> LMPOP 1 mylist LEFT
1) "mylist"
2) 1) "five"
127.0.0.1:6379> LRANGE mylist 0 -1
1) "four"
2) "three"
3) "two"
4) "one"
127.0.0.1:6379> LMPOP 1 mylist RIGHT COUNT 10
1) "mylist"
2) 1) "one"
   2) "two"
   3) "three"
   4) "four"
127.0.0.1:6379> LPUSH mylist "one" "two" "three" "four" "five"
(integer) 5
127.0.0.1:6379> LPUSH mylist2 "a" "b" "c" "d" "e"
(integer) 5
127.0.0.1:6379> LMPOP 2 mylist mylist2 right count 3
1) "mylist"
2) 1) "one"
   2) "two"
   3) "three"
127.0.0.1:6379> LRANGE mylist 0 -1
1) "five"
2) "four"
127.0.0.1:6379> LMPOP 2 mylist mylist2 right count 5
1) "mylist"
2) 1) "four"
   2) "five"
127.0.0.1:6379> LMPOP 2 mylist mylist2 right count 10
1) "mylist2"
2) 1) "a"
   2) "b"
   3) "c"
   4) "d"
   5) "e"
127.0.0.1:6379> EXISTS mylist mylist2
(integer) 0
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/lmpop.md">valkey-doc/commands/lmpop.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/lmpop.json">valkey/src/commands/lmpop.json</a>.</p>
