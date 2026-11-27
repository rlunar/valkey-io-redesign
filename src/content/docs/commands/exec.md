---
title: EXEC
slug: commands/exec
description: Executes all commands in a transaction if conditions match.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/exec.md
---
<ul class="meta-strip"><li>Since 1.2.0</li><li>Transactions</li><li>Complexity: O(N) for N conditions, plus the complexity of commands in the transaction</li><li>ACL: @slow @transaction</li></ul>

<div class="syntax"><b>EXEC</b> [IFEQ key value | IFNE key value | NX nonexisting-key | XX existing-key [IFEQ key value | IFNE key value | NX nonexisting-key | XX existing-key ...]]</div>


Executes all previously queued commands in a [transaction][tt] and restores the
connection state to normal.

[tt]: /topics/transactions/

When using `WATCH`, `EXEC` will execute commands only if the watched keys were
not modified, allowing for a [check-and-set mechanism][ttc].

[ttc]: /topics/transactions/#cas

## Options

`EXEC` accepts conditions that are checked before the queued commands run, providing [optimistic locking][ttcond] without `WATCH`:

[ttcond]: /topics/transactions/#exec-conditions

* `IFEQ` *key* *value* -- Execute only if *key* holds a string equal to *value*.
* `IFNE` *key* *value* -- Execute only if *key* does not exist, or holds a string different from *value*.
* `NX` *key* -- Execute only if *key* does not exist.
* `XX` *key* -- Execute only if *key* exists.

When multiple conditions are given, all of them must match.
If any condition does not match, or if a `WATCH`ed key was modified, the transaction is discarded and `EXEC` returns a Null reply.

The transaction is discarded and `EXEC` returns an `EXECABORT` error if `IFEQ` or `IFNE` is used on a key that does not hold a string, if the conditions are malformed, or if the user has no read permission on a condition key.
In cluster mode, condition keys must be in the same hash slot as the keys of the queued commands.

## Reply

One of the following:

* Array: each element being the reply to each of the commands in the atomic transaction.
* Null: the transaction was aborted because a `WATCH`ed key was touched or a condition did not match.

## Examples

```
127.0.0.1:6379> SET version 1
OK
127.0.0.1:6379> MULTI
OK
127.0.0.1:6379(TX)> SET version 2
QUEUED
127.0.0.1:6379(TX)> SET data "new data"
QUEUED
127.0.0.1:6379(TX)> EXEC IFEQ version 1
1) OK
2) OK
127.0.0.1:6379> MULTI
OK
127.0.0.1:6379(TX)> SET version 2
QUEUED
127.0.0.1:6379(TX)> EXEC IFEQ version 1
(nil)
```

## History

| Version | Change |
|---|---|
| 9.2.0 | Added the `IFEQ`, `IFNE`, `NX`, and `XX` options. |


---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/exec.md">valkey-doc/commands/exec.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/exec.json">valkey/src/commands/exec.json</a>.</p>
