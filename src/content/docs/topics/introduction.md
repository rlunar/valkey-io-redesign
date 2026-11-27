---
title: Introduction
slug: topics/introduction
description: Learn about the Valkey open source project
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/topics/introduction.md
---
Valkey is an open source (BSD licensed), in-memory __data structure store__ used as a database, cache, message broker, and streaming engine. Valkey provides [data structures](/topics/data-types/) such as
[strings](/topics/strings/), [hashes](/topics/hashes/), [lists](/topics/lists/), [sets](/topics/sets/), [sorted sets](/topics/sorted-sets/) with range queries, [bitmaps](/topics/bitmaps/), [hyperloglogs](/topics/hyperloglogs/), [geospatial indexes](/topics/geospatial/), and [streams](/topics/streams-intro/). Valkey has built-in [replication](/topics/replication/), [Lua scripting](/topics/eval-intro/), [LRU eviction](/topics/lru-cache/), [transactions](/topics/transactions/), and different levels of [on-disk persistence](/topics/persistence/), and provides high availability via [Valkey Sentinel](/topics/sentinel/) and automatic partitioning with [Valkey Cluster](/topics/cluster-tutorial/).

You can run __atomic operations__
on these types, like [appending to a string](/commands/append/);
[incrementing the value in a hash](/commands/hincrby/); [pushing an element to a
list](/commands/lpush/); [computing set intersection](/commands/sinter/),
[union](/commands/sunion/) and [difference](/commands/sdiff/);
or [getting the member with highest ranking in a sorted set](/commands/zrange/).

To achieve top performance, Valkey works with an
**in-memory dataset**. Depending on your use case, Valkey can persist your data either
by periodically [dumping the dataset to disk](/topics/persistence/#snapshotting)
or by [appending each command to a disk-based log](/topics/persistence/#append-only-file). You can also disable persistence if you just need a feature-rich, networked, in-memory cache.

Valkey supports [asynchronous replication](/topics/replication/), with fast non-blocking synchronization and auto-reconnection with partial resynchronization on net split.

Valkey also includes:

* [Transactions](/topics/transactions/)
* [Pub/Sub](/topics/pubsub/)
* [Lua scripting](/commands/eval/)
* [Keys with a limited time-to-live](/commands/expire/)
* [LRU eviction of keys](/topics/lru-cache/)
* [Automatic failover](/topics/sentinel/)

You can use Valkey from most programming languages. See [clients](https://valkey.io/clients/).

Valkey is written in **ANSI C 11** with Atomics and a few GCC/Clang built-ins like `__builtin_clz()`.
It works on most POSIX systems like Linux, \*BSD and MacOS, without external dependencies.
Linux and MacOS are the two operating systems where Valkey is developed and tested the most, and we **recommend using Linux for deployment**.
Valkey may work on Solaris-derived systems like Illumos, but support is *best effort*.
Supported hardware includes x86-64 (AKA amd64), x86 (32-bit) and AArch64 (64-bit ARM).
It is also known to work on IBM z/Architecture like s390x and builds for this system are available from the Fedora distro.
There is no official support for Windows builds.

---

<p class="doc-source">Source: <a href="https://github.com/valkey-io/valkey-doc/blob/main/topics/introduction.md">valkey-doc/topics/introduction.md</a>. CC BY-SA 4.0.</p>
