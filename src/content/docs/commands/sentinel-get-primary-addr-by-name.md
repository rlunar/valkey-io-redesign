---
title: SENTINEL GET-PRIMARY-ADDR-BY-NAME
slug: commands/sentinel-get-primary-addr-by-name
description: Returns the port and address of a primary instance.
sidebar:
  hidden: true
editUrl: false
banner:
  content: No valkey-doc page yet. This reference is generated from the command metadata in <code>valkey</code>; <a href="https://github.com/valkey-io/valkey-doc/pulls?q=GET-PRIMARY-ADDR-BY-NAME">look for an open docs PR</a>.
---
<ul class="meta-strip"><li>Since 8.0.0</li><li>Sentinel</li><li>Complexity: O(1)</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>SENTINEL GET-PRIMARY-ADDR-BY-NAME</b> primary-name</div>


Returns the port and address of a primary instance.

## Arguments

| Argument | Type |
|---|---|
| `primary-name` | string |

## Reply

- array

---

<p class="doc-source">Generated from <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/sentinel-get-primary-addr-by-name.json">valkey/src/commands/sentinel-get-primary-addr-by-name.json</a>.</p>
