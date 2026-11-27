---
name: LibreDB Studio
link: https://libredb.org
image: /img/libredb-studio.svg
alt: LibreDB Studio Logo
---
### Valkey offering

[LibreDB Studio](https://libredb.org) connects to Valkey over the Redis protocol. Its key explorer walks the keyspace with SCAN instead of KEYS, and its monitoring view reads INFO, SLOWLOG and CLIENT LIST, so it works with a read-only ACL user.

### About the organization

LibreDB is an open source project that builds LibreDB Studio, a web-based database IDE released under the MIT license on [GitHub](https://github.com/libredb/libredb-studio). LibreDB Studio runs as a Docker container, a Helm chart or `npx @libredb/studio`, and connects to relational, document, key-value and streaming engines from one browser tab.
