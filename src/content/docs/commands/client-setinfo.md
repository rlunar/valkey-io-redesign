---
title: CLIENT SETINFO
slug: commands/client-setinfo
description: Sets information specific to the client or connection.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/client-setinfo.md
---
<ul class="meta-strip"><li>Since 7.2.0</li><li>Connection</li><li>Complexity: O(1)</li><li>ACL: @connection @slow</li></ul>

<div class="syntax"><b>CLIENT SETINFO</b> &lt;lib-name libname | lib-ver libver&gt;</div>


The `CLIENT SETINFO` command assigns various info attributes to the current connection which are displayed in the output of [`CLIENT LIST`](/commands/client-list/) and [`CLIENT INFO`](/commands/client-info/).

Client libraries are expected to pipeline this command after authentication on all connections
and ignore failures since they could be connected to an older version that doesn't support them.

Currently the supported attributes are:
* `lib-name` - meant to hold the name of the client library that's in use.
* `lib-ver` - meant to hold the client library's version.

There is no limit to the length of these attributes. However it is not possible to use spaces, newlines, or other non-printable characters that would violate the format of the `CLIENT LIST` reply.

Note that these attributes are **not** cleared by the [`RESET`](/commands/reset/) command.

## Reply

`OK` if the attribute name was successfully set.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/client-setinfo.md">valkey-doc/commands/client-setinfo.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/client-setinfo.json">valkey/src/commands/client-setinfo.json</a>.</p>
