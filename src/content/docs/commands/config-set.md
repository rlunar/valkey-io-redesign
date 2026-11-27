---
title: CONFIG SET
slug: commands/config-set
description: Sets configuration parameters in-flight.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/config-set.md
---
<ul class="meta-strip"><li>Since 2.0.0</li><li>Server</li><li>Complexity: O(N) when N is the number of configuration parameters provided</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>CONFIG SET</b> parameter value [parameter value ...]</div>


The `CONFIG SET` command is used in order to reconfigure the server at run time
without the need to restart Valkey.
You can change both trivial parameters or switch from one to another persistence
option using this command.

The list of configuration parameters supported by `CONFIG SET` can be obtained
issuing a [`CONFIG GET *`](/commands/config-get/) command, that is the symmetrical command used to obtain
information about the configuration of a running Valkey instance.

All the configuration parameters set using `CONFIG SET` are immediately loaded
by Valkey and will take effect starting with the next command executed.

All the supported parameters have the same meaning of the equivalent
configuration parameter used in the [valkey.conf][hgcarr22rc] file.

[hgcarr22rc]: http://github.com/valkey-io/valkey/raw/unstable/valkey.conf

Note that you should look at the valkey.conf file relevant to the version you're
working with as configuration options might change between versions. The link
above is to the latest development version.

It is possible to switch persistence from RDB snapshotting to append-only file
(and the other way around) using the `CONFIG SET` command.
For more information about how to do that please check the [persistence
page][tp].

[tp]: /topics/persistence/

In general what you should know is that setting the `appendonly` parameter to
`yes` will start a background process to save the initial append-only file
(obtained from the in memory data set), and will append all the subsequent
commands on the append-only file, thus obtaining exactly the same effect of a
Valkey server that started with AOF turned on since the start.

You can have both the AOF enabled with RDB snapshotting if you want, the two
options are not mutually exclusive.

## Reply

`OK` when the configuration was set properly. Otherwise an error is returned.

## History

| Version | Change |
|---|---|
| 7.0.0 | Added the ability to set multiple parameters in one call. |


---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/config-set.md">valkey-doc/commands/config-set.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/config-set.json">valkey/src/commands/config-set.json</a>.</p>
