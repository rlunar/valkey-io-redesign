---
title: AUTH
slug: commands/auth
description: Authenticates the connection.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/auth.md
---
<ul class="meta-strip"><li>Since 1.0.0</li><li>Connection</li><li>Complexity: O(N) where N is the number of passwords defined for the user</li><li>ACL: @connection @fast</li></ul>

<div class="syntax"><b>AUTH</b> [username] password</div>


The AUTH command authenticates the current connection using the [Valkey ACL system](/topics/acl/).

The standard way to `AUTH` is the two-argument form:

    AUTH <username> <password>

This authenticates the current connection with one of the users
defined in the ACL list (see [`ACL SETUSER`](/commands/acl-setuser/) and the official [ACL guide](/topics/acl/) for more information).

When the single argument form of the command is used, where only the password is specified,
it is assumed that the implicit username is "default".

    AUTH <password>

This form authenticates against the "default" user's password set with `requirepass`.

If the password provided via AUTH matches the password in the configuration file, the server replies with the `OK` status code and starts accepting commands.
Otherwise, an error is returned and the clients needs to try a new password.

## Security notice

Because of the high performance nature of Valkey, it is possible to try
a lot of passwords in parallel in very short time, so make sure to generate a
strong and very long password so that this attack is infeasible.
A good way to generate strong passwords is via the [`ACL GENPASS`](/commands/acl-genpass/) command.

## Reply

`OK`, or an error if the password, or username/password pair, is invalid.

## History

| Version | Change |
|---|---|
| 6.0.0 | Added ACL style (username and password). |


---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/auth.md">valkey-doc/commands/auth.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/auth.json">valkey/src/commands/auth.json</a>.</p>
