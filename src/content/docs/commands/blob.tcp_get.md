---
title: BLOB.TCP_GET
slug: commands/blob.tcp_get
description: Returns the payload of a large object, sent inline over the connection
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/blob.tcp_get.md
---
<ul class="meta-strip"><li>Valkey Large Object 0.1.0</li><li>Large object</li><li>Complexity: O(N), where N is the size of the object in bytes.</li><li>ACL: @read @fast @largeobj</li><li><a href="https://github.com/valkey-io/valkey-large-object">Module repo</a></li></ul>

<div class="syntax"><b>BLOB.TCP_GET</b> key</div>


Returns the payload of the large object stored at `key`.
The server sends the payload inline in the reply, over the normal Valkey connection.

If `key` does not exist, the command returns nil.
If `key` holds a value of a different type, the command returns a `WRONGTYPE` error.

The reply does not include the checksum.
To get the length and the CRC32C checksum of the object, use [`BLOB.INFO`](/commands/blob.info/).

In the `Dram` operating mode, the server reads the object from DRAM.
In the `Tiered` operating mode, the server reads the object from the DRAM cache if a cached copy is ready.
Otherwise, the server reads the object from disk.
If too many disk operations run at the same time for the disk staging buffers, the command returns `ERR disk staging buffer pool exhausted; retry later`.
The error is temporary: a retry later can succeed, after operations in progress finish.
When an object gets sufficient reads, the server can copy it into the DRAM cache.
For the cache configuration, see [Valkey Large Object - Configuration and Monitoring](/topics/large-object-configuration/).

This is a blocking command, so it cannot run in transactions, scripts, functions, or module calls (see [Limitations](/topics/large-object/#limitations)).

To store an object over TCP, use [`BLOB.TCP_SET`](/commands/blob.tcp_set/).
To write the payload directly into client memory with RDMA, use [`BLOB.RDMA_GET`](/commands/blob.rdma_get/).

## Reply

One of the following:

* String: the payload of the object.
* Null: if the key does not exist.

An error occurs if a disk read fails, if `Tiered` mode has no free disk staging buffers, if the command runs in a transaction or a script, or if the key holds a value of a different type. See [Errors at run time](/topics/large-object-getting-started/#errors-at-run-time) for all errors.

## Examples

```
127.0.0.1:6379> BLOB.TCP_SET mykey "Hello, large object!"
OK
127.0.0.1:6379> BLOB.TCP_GET mykey
"Hello, large object!"
127.0.0.1:6379> BLOB.TCP_GET nosuchkey
(nil)
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/blob.tcp_get.md">valkey-doc/commands/blob.tcp_get.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey-large-object/blob/main/src/commands/blob.tcp_get.json">valkey-large-object/src/commands/blob.tcp_get.json</a>.</p>
