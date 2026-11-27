---
title: GEODIST
slug: commands/geodist
description: Returns the distance between two members of a geospatial index.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/geodist.md
---
<ul class="meta-strip"><li>Since 3.2.0</li><li>Geospatial indices</li><li>Complexity: O(1)</li><li>ACL: @geo @read @slow</li></ul>

<div class="syntax"><b>GEODIST</b> key member1 member2 [m | km | ft | mi]</div>


Return the distance between two members in the geospatial index represented by the sorted set.

Given a sorted set representing a geospatial index, populated using the [`GEOADD`](/commands/geoadd/) command, the command returns the distance between the two specified members in the specified unit.

If one or both the members are missing, the command returns NULL.

The unit must be one of the following, and defaults to meters:

* **m** for meters.
* **km** for kilometers.
* **mi** for miles.
* **ft** for feet.

The distance is computed assuming that the Earth is a perfect sphere, so errors up to 0.5% are possible in edge cases.

## Reply

One of the following:

* Null: one or both of the elements are missing.
* String: distance as a double (represented as a string) in the specified units.

## Examples

```
127.0.0.1:6379> GEOADD Sicily 13.361389 38.115556 "Palermo" 15.087269 37.502669 "Catania"
(integer) 2
127.0.0.1:6379> GEODIST Sicily Palermo Catania
"166274.1516"
127.0.0.1:6379> GEODIST Sicily Palermo Catania km
"166.2742"
127.0.0.1:6379> GEODIST Sicily Palermo Catania mi
"103.3182"
127.0.0.1:6379> GEODIST Sicily Foo Bar
(nil)
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/geodist.md">valkey-doc/commands/geodist.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/geodist.json">valkey/src/commands/geodist.json</a>.</p>
