# Test fixtures

`repos/` is a tiny copy of the source repos that `scripts/import-content.mjs` reads,
used by `scripts/import-content.test.mjs`. Files are copied unchanged from:

- valkey@1b03cf5e3 `src/commands/` (BSD-3-Clause)
- valkey-bloom@74d7eb1, valkey-search@f30b4c8 `src/commands/` (BSD-3-Clause)
- valkey-doc@566206a9 `groups.json`, `commands/` (CC BY-SA 4.0)

`valkey-doc/commands/orphan.md` is synthetic: a doc page with no command JSON.

Chosen to cover: plain command (SET), oneof/optional/multiple (ZADD, MSET), container (CLUSTER INFO),
deprecated with replaced_by (CLUSTER SLAVES), multiple_token blocks (BITFIELD_RO, CLIENT TRACKING),
module command (BF.ADD), JSON-only command (PHSET, ZADD, BITFIELD_RO, CLIENT TRACKING have no doc here),
internal command to skip (FT._DEBUG).
