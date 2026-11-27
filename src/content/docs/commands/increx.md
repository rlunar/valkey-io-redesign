---
title: INCREX
slug: commands/increx
description: Increments the numeric value of a key with an option to expire. Uses 0 as initial value if the key doesn't exist.
sidebar:
  hidden: true
editUrl: false
banner:
  content: No valkey-doc page yet. This reference is generated from the command metadata in <code>valkey</code>; <a href="https://github.com/valkey-io/valkey-doc/pulls?q=INCREX">look for an open docs PR</a>.
---
<ul class="meta-strip"><li>Since 9.2.0</li><li>String</li><li>Complexity: O(1)</li><li>ACL: @fast @string @write</li></ul>

<div class="syntax"><b>INCREX</b> key [NX | XX] [EX ex | PX px | EXAT unix-time-seconds | PXAT unix-time-milliseconds | PERSIST] [ENX] [BYINT integer | BYFLOAT float] [LBOUND lowerbound] [UBOUND upperbound] [SATURATE]</div>


Increments the numeric value of a key with an option to expire. Uses 0 as initial value if the key doesn't exist.

## Arguments

| Argument | Type | Description |
|---|---|---|
| `key` | key |  |
| `condition` | oneof, optional |  |
| &nbsp;&nbsp;`NX` | pure-token |  |
| &nbsp;&nbsp;`XX` | pure-token |  |
| `expiration` | oneof, optional |  |
| &nbsp;&nbsp;`EX` | integer |  |
| &nbsp;&nbsp;`PX` | integer |  |
| &nbsp;&nbsp;`EXAT` | unix-time |  |
| &nbsp;&nbsp;`PXAT` | unix-time |  |
| &nbsp;&nbsp;`PERSIST` | pure-token |  |
| `ENX` | pure-token, optional | Only set the expiration if the key currently has no TTL. Requires one of EX/PX/EXAT/PXAT; cannot be combined with PERSIST. |
| `increment` | oneof, optional |  |
| &nbsp;&nbsp;`BYINT` | integer |  |
| &nbsp;&nbsp;`BYFLOAT` | double |  |
| `LBOUND` | string, optional | Integer when used with BYINT, floating-point when used with BYFLOAT. |
| `UBOUND` | string, optional | Integer when used with BYINT, floating-point when used with BYFLOAT. |
| `SATURATE` | pure-token, optional | Saturate the result to LBOUND/UBOUND (or the type limits when no explicit bound is given) when out of bounds. Without this option, out-of-bounds operations are rejected and reply [current_value, 0]. |

## Reply

- array

---

<p class="doc-source">Generated from <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/increx.json">valkey/src/commands/increx.json</a>.</p>
