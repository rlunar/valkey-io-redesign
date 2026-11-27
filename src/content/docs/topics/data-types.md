---
title: Data types
slug: topics/data-types
description: Overview of data types supported by Valkey
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/topics/data-types.md
---
Valkey is a data structure server.
At its core, Valkey provides a collection of native data types that help you solve a wide variety of problems, from [caching](/topics/client-side-caching/) to [queuing](/topics/lists/) to [event processing](/topics/streams-intro/).
Below is a short description of each data type, with links to broader overviews and command references.

If you'd like to try a comprehensive tutorial for each data structure, see their overview pages below.

## Strings

[Strings](/topics/strings/) are the most basic Valkey data type, representing a sequence of bytes.
For more information, see:

* [Overview of Strings](/topics/strings/)
* [String command reference](/commands/#string)

## Lists

[Lists](/topics/lists/) are lists of strings sorted by insertion order.
For more information, see:

* [Overview of Lists](/topics/lists/)
* [List command reference](/commands/#list)

## Sets

[Sets](/topics/sets/) are unordered collections of unique strings that act like the sets from your favorite programming language (for example, [Java HashSets](https://docs.oracle.com/javase/7/docs/api/java/util/HashSet.html), [Python sets](https://docs.python.org/3.10/library/stdtypes.html#set-types-set-frozenset), and so on).
With a Set, you can add, remove, and test for existence in O(1) time (in other words, regardless of the number of set elements).
For more information, see:

* [Overview of Sets](/topics/sets/)
* [Set command reference](/commands/#set)

## Hashes

[Hashes](/topics/hashes/) are record types modeled as collections of field-value pairs.
As such, Hashes resemble [Python dictionaries](https://docs.python.org/3/tutorial/datastructures.html#dictionaries), [Java HashMaps](https://docs.oracle.com/javase/8/docs/api/java/util/HashMap.html), and [Ruby hashes](https://ruby-doc.org/core-3.1.2/Hash.html).
For more information, see:

* [Overview of Hashes](/topics/hashes/)
* [Hashes command reference](/commands/#hash)

## Sorted sets

[Sorted Sets](/topics/sorted-sets/) are collections of unique strings that maintain order by each string's associated score.
For more information, see:

* [Overview of Sorted Sets](/topics/sorted-sets/)
* [Sorted Set command reference](/commands/#sorted-set)

## Streams

A [Stream](/topics/streams-intro/) is a data structure that acts like an append-only log.
Streams help record events in the order they occur and then syndicate them for processing.
For more information, see:

* [Overview of Streams](/topics/streams-intro/)
* [Streams command reference](/commands/#stream)

## Geospatial indexes

[Geospatial indexes](/topics/geospatial/) are useful for finding locations within a given geographic radius or bounding box.
For more information, see:

* [Overview of Geospatial indexes](/topics/geospatial/)
* [Geospatial indexes command reference](/commands/#geo)

## Bitmaps

[Bitmaps](/topics/bitmaps/) let you perform bitwise operations on strings. 
For more information, see:

* [Overview of Bitmaps](/topics/bitmaps/)
* [Bitmap command reference](/commands/#bitmap)

## Bitfields

[Bitfields](/topics/bitfields/) efficiently encode multiple counters in a string value.
Bitfields provide atomic get, set, and increment operations and support different overflow policies.
For more information, see:

* [Overview of Bitfields](/topics/bitfields/)
* The `BITFIELD` command.

## HyperLogLog

The [HyperLogLog](/topics/hyperloglogs/) data structures provide probabilistic estimates of the cardinality (i.e., number of elements) of large sets. For more information, see:

* [Overview of HyperLogLog](/topics/hyperloglogs/)
* [HyperLogLog command reference](/commands/#hyperloglog)

## Bloom Filter

[Bloom filters](/topics/bloomfilters/) are a space efficient probabilistic data structure that allows adding elements and checking if item/s are definitely not present, or if there is a possibility they exist (with the configured false positive rate).

The Bloom filter data type / command support is provided by the `valkey-bloom` module.
For more information, see:

* [Overview of Bloom Filters](/topics/bloomfilters/)
* [Bloom filter command reference](/commands/#bloom)
* [Valkey-bloom module on GitHub](https://github.com/valkey-io/valkey-bloom/)

## Large Object

[Large objects](/topics/large-object/) are large binary values, such as machine learning KV cache blocks, tensors, and embeddings, stored in DRAM or in tiered DRAM and NVMe storage, with optional RDMA transfer to and from client memory.

The large object data type / command support is provided by the `valkey-large-object` module, which is at version 0.x.
For more information, see:

* [Overview of Large Objects](/topics/large-object/)
* [Large object command reference](/commands/#large-object)
* [Valkey-large-object module on GitHub](https://github.com/valkey-io/valkey-large-object/)

## Extensions

To extend the features provided by the included data types, use one of these options:

1. Write your own custom [server-side functions in Lua](/topics/programmability/).
2. Write your own Valkey module using [Modules Introduction](/topics/modules-intro/) and [Modules API](/topics/modules-api-ref/).

---

<p class="doc-source">Source: <a href="https://github.com/valkey-io/valkey-doc/blob/main/topics/data-types.md">valkey-doc/topics/data-types.md</a>. CC BY-SA 4.0.</p>
