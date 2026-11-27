---
title: JSON.ARRINDEX
slug: commands/json.arrindex
description: Search for the first occurrence of a scalar JSON value in arrays located at the specified path. Indices out of range are adjusted.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/json.arrindex.md
---
<ul class="meta-strip"><li>Valkey JSON 1.0.0</li><li>JSON</li><li>Complexity: O(N), where N is the length of the array.</li><li>ACL: @read @fast @json</li><li><a href="https://github.com/valkey-io/valkey-json">Module repo</a></li></ul>

<div class="syntax"><b>JSON.ARRINDEX</b> key path json-scalar [start] [end]</div>


Search for the first occurrence of a scalar JSON value in the arrays at the path.


* Out of range errors are treated by rounding the index to the array's start and end.
* If start > end, return -1 (not found).

## Reply

* If the path is enhanced syntax:
  * Array of integers. Each value is the index of the matching element in the array at the path. The value is -1 if not found.
  * Null: For each path where the value is not an array.
* If the path is restricted syntax:
  * Integer: The index of matching element, or -1 if not found.
* Error:
  * if the path does not exist.
  * if the value at the path is not an array (only for restricted syntax).

## Examples

Enhanced path syntax:

```bash
127.0.0.1:6379> JSON.SET k1 . '[[], ["a"], ["a", "b"], ["a", "b", "c"]]'
OK
127.0.0.1:6379> JSON.ARRINDEX k1 $[*] '"b"'
1) (integer) -1
2) (integer) -1
3) (integer) 1
4) (integer) 1
```

Restricted path syntax:

```bash
127.0.0.1:6379> JSON.SET k1 . '{"children": ["John", "Jack", "Tom", "Bob", "Mike"]}'
OK
127.0.0.1:6379> JSON.ARRINDEX k1 .children '"Tom"'
(integer) 2
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/json.arrindex.md">valkey-doc/commands/json.arrindex.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey-json/blob/main/src/commands/json.arrindex.json">valkey-json/src/commands/json.arrindex.json</a>.</p>
