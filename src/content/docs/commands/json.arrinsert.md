---
title: JSON.ARRINSERT
slug: commands/json.arrinsert
description: Insert one or more values into an array at the given path before the specified index.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/json.arrinsert.md
---
<ul class="meta-strip"><li>Valkey JSON 1.0.0</li><li>JSON</li><li>Complexity: O(N) where N is the length of the array.</li><li>ACL: @write @fast @json</li><li><a href="https://github.com/valkey-io/valkey-json">Module repo</a></li></ul>

<div class="syntax"><b>JSON.ARRINSERT</b> key path index json [json ...]</div>


Insert one or more values into the array values at path before the index.


* Inserting at index 0 prepends to the array.
* A negative index values is interpreted as starting from the end.
* The index must be in the array's boundary.

## Reply

* If the path is enhanced syntax:
  * Array of integers representing the new length of the array at each path.
  * Null: For each path where the value is an empty array or not an array.
* If the path is restricted syntax:
  * Integer: The new length of the array.
* Error:
  * if the path does not exist.
  * if the value at the path is not an array (only for restricted syntax).
  * if the index argument is out of bounds.

## Examples

Enhanced path syntax:

```bash
127.0.0.1:6379> JSON.SET k1 . '[[], ["a"], ["a", "b"]]'
OK
127.0.0.1:6379> JSON.ARRINSERT k1 $[*] 0 '"c"'
1) (integer) 1
2) (integer) 2
3) (integer) 3
127.0.0.1:6379> JSON.GET k1
"[[\"c\"],[\"c\",\"a\"],[\"c\",\"a\",\"b\"]]"
```

Restricted path syntax:

```bash
127.0.0.1:6379> JSON.SET k1 . '[[], ["a"], ["a", "b"]]'
OK
127.0.0.1:6379> JSON.ARRINSERT k1 . 0 '"c"'
(integer) 4
127.0.0.1:6379> JSON.GET k1
"[\"c\",[],[\"a\"],[\"a\",\"b\"]]"
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/json.arrinsert.md">valkey-doc/commands/json.arrinsert.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey-json/blob/main/src/commands/json.arrinsert.json">valkey-json/src/commands/json.arrinsert.json</a>.</p>
