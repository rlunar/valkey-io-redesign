---
title: JSON.MERGE
slug: commands/json.merge
description: Merge JSON values at the specified path. Creates a new key if it does not exist, or merges new values with existing values if the key already exists.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/json.merge.md
---
<ul class="meta-strip"><li>Valkey JSON 1.1.0</li><li>JSON</li><li>Complexity: O(M+N) when path evaluates to a single value, where M is the size of the original value and N is the size of the new value. O(P*(M_avg+N)) when path evaluates to multiple values, where P is the number of matched paths, M_avg is the average size of original values, and N is the size of the new value.</li><li>ACL: @write @slow @json</li><li><a href="https://github.com/valkey-io/valkey-json">Module repo</a></li></ul>

<div class="syntax"><b>JSON.MERGE</b> key path json</div>


Merge a JSON value into the value at the path using [RFC 7396](https://www.rfc-editor.org/rfc/rfc7396) JSON Merge Patch semantics.

* If the key does not exist:
    * A new key is created when the path is the document root (`.` or `$`).
    * Otherwise, the command returns a `SYNTAXERR` error.
* If the key exists:
    * If the patch value is an object, its members are merged recursively into the value at the path. A non-object value at the path is treated as an empty object:
        * Members present only in the patch are added.
        * Members present in both are replaced by the merged result.
        * Members set to `null` in the patch are deleted from the target.
    * If the patch value is not an object (for example a string, number, boolean, array, or `null`), the value at the path is replaced entirely.
    * If the path exists except for the final child, and the parent is an object, the final child is created and set to the patch value with `null` members removed.
    * If the parent does not exist, the command returns a `NONEXISTENT` error.
    * If the parent exists but is not an object, the command returns an `ERROR` error.
    * Arrays are replaced, not merged element-by-element.
* Document nesting is subject to the configured maximum depth (`json.max-path-limit`).
  A merge whose result would exceed that depth returns a `LIMIT` error and leaves the document unchanged.

## Reply

* `OK` if the operation was successful.
* Error: If the operation failed.

## Examples

Restricted path syntax:

```
127.0.0.1:6379> JSON.MERGE k1 . '{"a":1,"b":2}'
OK
127.0.0.1:6379> JSON.GET k1
"{\"a\":1,\"b\":2}"
127.0.0.1:6379> JSON.MERGE k1 . '{"b":3,"c":4}'
OK
127.0.0.1:6379> JSON.GET k1
"{\"a\":1,\"b\":3,\"c\":4}"

127.0.0.1:6379> JSON.SET k2 . '{"a":{"x":1,"y":2},"b":10}'
OK
127.0.0.1:6379> JSON.MERGE k2 .a '{"y":3,"z":4}'
OK
127.0.0.1:6379> JSON.GET k2 .a
"{\"x\":1,\"y\":3,\"z\":4}"

127.0.0.1:6379> JSON.SET k3 . '{"a":1,"b":2,"c":3}'
OK
127.0.0.1:6379> JSON.MERGE k3 . '{"b":null}'
OK
127.0.0.1:6379> JSON.GET k3
"{\"a\":1,\"c\":3}"

127.0.0.1:6379> JSON.SET k4 . '{"str":"hello","arr":[1,2,3],"obj":{"x":1}}'
OK
127.0.0.1:6379> JSON.MERGE k4 . '{"str":"world","arr":[4,5],"obj":{"y":2}}'
OK
127.0.0.1:6379> JSON.GET k4
"{\"str\":\"world\",\"arr\":[4,5],\"obj\":{\"x\":1,\"y\":2}}"
```

Enhanced path syntax:

```
127.0.0.1:6379> JSON.SET k1 . '{"users":[{"name":"Alice","meta":{"active":false}},{"name":"Bob","meta":{"active":false}}]}'
OK
127.0.0.1:6379> JSON.MERGE k1 '$..meta' '{"active":true,"updated":true}'
OK
127.0.0.1:6379> JSON.GET k1 .users[0].meta
"{\"active\":true,\"updated\":true}"
127.0.0.1:6379> JSON.GET k1 .users[1].meta
"{\"active\":true,\"updated\":true}"
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/json.merge.md">valkey-doc/commands/json.merge.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey-json/blob/main/src/commands/json.merge.json">valkey-json/src/commands/json.merge.json</a>.</p>
