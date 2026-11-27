---
title: FT.DROPINDEX
slug: commands/ft.dropindex
description: Drop the index created by FT.CREATE command. It is an error if the index doesn't exist
sidebar:
  hidden: true
---
<ul class="meta-strip"><li>Valkey Search 1.0.0</li><li>Search</li><li>Complexity: O(N)</li><li>ACL: @fast @write @search</li></ul>

<div class="syntax"><b>FT.DROPINDEX</b> index-name</div>


Drop the index created earlier by `FT.CREATE` command. It is an error if the index doesn't exist.

```
FT.DROPINDEX <index-name>
```

- `<index-name>` (required): The name of the index to delete.

`RESPONSE` OK or Error.

## Reply

`OK`.

---

<p class="doc-source">Source: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/ft.dropindex.md">valkey-doc/commands/ft.dropindex.md</a> and <code>valkey-search</code> command metadata. CC BY-SA 4.0.</p>
