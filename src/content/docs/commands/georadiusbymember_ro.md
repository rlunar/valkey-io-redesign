---
title: GEORADIUSBYMEMBER_RO
slug: commands/georadiusbymember_ro
description: Returns members from a geospatial index that are within a distance from a member.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/georadiusbymember_ro.md
---
<ul class="meta-strip"><li>Since 3.2.10</li><li>Geospatial indices</li><li>Complexity: O(N+log(M)) where N is the number of elements inside the bounding box of the circular area delimited by center and radius and M is the number of items inside the index.</li><li>ACL: @geo @read @slow</li></ul>

<div class="syntax"><b>GEORADIUSBYMEMBER_RO</b> key member radius &lt;m | km | ft | mi&gt; [WITHCOORD] [WITHDIST] [WITHHASH] [COUNT count [ANY]] [ASC | DESC]</div>


Read-only variant of the `GEORADIUSBYMEMBER` command.

This command is identical to the `GEORADIUSBYMEMBER` command, except that it doesn't support the optional `STORE` and `STOREDIST` parameters.

## Alternative

`GEOSEARCH` with the `BYRADIUS` and `FROMMEMBER` arguments.

## Reply

One of the following:

* If no `WITH*` option is specified, an array of matched member names
* If `WITHCOORD`, `WITHDIST`, or `WITHHASH` options are specified, the command returns an array of arrays, where each sub-array represents a single item:
    * The distance from the center as a floating point number, in the same unit specified in the radius.
    * The Geohash integer.
    * The coordinates as a two items x,y array (longitude,latitude).

## History

| Version | Change |
|---|---|
| 6.2.0 | Added the `ANY` option for `COUNT`. |
| 7.0.0 | Added support for uppercase unit names. |


---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/georadiusbymember_ro.md">valkey-doc/commands/georadiusbymember_ro.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/georadiusbymember_ro.json">valkey/src/commands/georadiusbymember_ro.json</a>.</p>
