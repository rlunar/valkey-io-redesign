---
title: JSON.TYPE
slug: commands/json.type
description: Report the type of the values at the given path.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/json.type.md
---
<ul class="meta-strip"><li>Valkey JSON 1.0.0</li><li>JSON</li><li>Complexity: O(N) where N is the number of json values matched by the path.</li><li>ACL: @read @fast @json</li><li><a href="https://github.com/valkey-io/valkey-json">Module repo</a></li></ul>

<div class="syntax"><b>JSON.TYPE</b> key [path]</div>


Report type of the values at the given path.

## Reply

* If the path is enhanced syntax:
  * Array of strings representing type of the value at each path (one of: 'null', 'boolean', 'string', 'number', 'integer', 'object', 'array').
  * Null: For each path that does not exist.
  * Array: Empty array if the document key does not exist.
* If the path is restricted syntax:
  * String: Type of the value.
  * Null: If the document key does not exist.
  * Null: If the JSON path is invalid or does not exist.

## Examples

Enhanced path syntax:

```bash
127.0.0.1:6379> JSON.SET k1 . '[1, 2.3, "foo", true, null, {}, []]'
OK
127.0.0.1:6379> JSON.TYPE k1 $[*]
1) integer
2) number
3) string
4) boolean
5) null
6) object
7) array
```

Restricted path syntax:

```bash
127.0.0.1:6379> JSON.SET k1 . '{"firstName":"John","lastName":"Smith","age":27,"weight":135.25,"isAlive":true,"address":{"street":"21 2nd Street","city":"New York","state":"NY","zipcode":"10021-3100"},"phoneNumbers":[{"type":"home","number":"212 555-1234"},{"type":"office","number":"646 555-4567"}],"children":[],"spouse":null}'
OK
127.0.0.1:6379> JSON.TYPE k1
object
127.0.0.1:6379> JSON.TYPE k1 .children
array
127.0.0.1:6379> JSON.TYPE k1 .firstName
string
127.0.0.1:6379> JSON.TYPE k1 .age
integer
127.0.0.1:6379> JSON.TYPE k1 .weight
number
127.0.0.1:6379> JSON.TYPE k1 .isAlive
boolean
127.0.0.1:6379> JSON.TYPE k1 .spouse
null
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/json.type.md">valkey-doc/commands/json.type.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey-json/blob/main/src/commands/json.type.json">valkey-json/src/commands/json.type.json</a>.</p>
