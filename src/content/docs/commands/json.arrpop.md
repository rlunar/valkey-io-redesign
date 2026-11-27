---
title: JSON.ARRPOP
slug: commands/json.arrpop
description: Remove and returns the element at the given index. Popping an empty array returns null.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/json.arrpop.md
---
<ul class="meta-strip"><li>Valkey JSON 1.0.0</li><li>JSON</li><li>Complexity: O(N) where N is the number of jsons arrays matched by the path.</li><li>ACL: @write @fast @json</li><li><a href="https://github.com/valkey-io/valkey-json">Module repo</a></li></ul>

<div class="syntax"><b>JSON.ARRPOP</b> key [path] [index]</div>


Remove and return element at the index from the array. Popping an empty array returns null.

## Reply

* If the path is enhanced syntax:
  * Array of bulk strings representing popped values at each path.
  * Null: For each path where the value is an empty array or not an array.
* If the path is restricted syntax:
  * String: The popped JSON value.
  * Null: If the array is empty.
* Error:
  * if the value at the path is not an array (only for restricted syntax).

## Examples

Enhanced path syntax:

```bash
127.0.0.1:6379> JSON.SET k1 . '[[], ["a"], ["a", "b"]]'
OK
127.0.0.1:6379> JSON.ARRPOP k1 $[*]
1) (nil)
2) "\"a\""
3) "\"b\""
127.0.0.1:6379> JSON.GET k1
"[[],[],[\"a\"]]"
```

Restricted path syntax:

```bash
127.0.0.1:6379> JSON.SET k1 . '[[], ["a"], ["a", "b"]]'
OK
127.0.0.1:6379> JSON.ARRPOP k1
"[\"a\",\"b\"]"
127.0.0.1:6379> JSON.GET k1
"[[],[\"a\"]]"

127.0.0.1:6379> JSON.SET k2 . '[[], ["a"], ["a", "b"]]'
OK
127.0.0.1:6379> JSON.ARRPOP k2 . 0
"[]"
127.0.0.1:6379> JSON.GET k2
"[[\"a\"],[\"a\",\"b\"]]"
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/json.arrpop.md">valkey-doc/commands/json.arrpop.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey-json/blob/main/src/commands/json.arrpop.json">valkey-json/src/commands/json.arrpop.json</a>.</p>
