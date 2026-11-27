# title: Persistence and backups
# about: Valkey keeps data in memory and writes it to disk as RDB snapshots, an append-only file (AOF), or both. See the persistence topic for the trade-offs.
valkey-cli CONFIG GET save  # RDB snapshot schedule: seconds and changes
#~> ^save\n
valkey-cli CONFIG GET appendonly  # is the append-only file on?
#~> ^appendonly\n(yes|no)$
valkey-cli BGSAVE  # write a snapshot in the background
#=> Background saving started
valkey-cli LASTSAVE  # Unix time of the last successful snapshot
#~> ^\d{10}$
valkey-cli INFO persistence | grep -E '^(rdb_last_bgsave_status|aof_enabled):'
#~> rdb_last_bgsave_status:ok
valkey-cli --rdb backup.rdb  # copy a snapshot from the server to a local file
#~> Transfer finished with success
valkey-cli BGREWRITEAOF  # compact the append-only file
#~> Background append only file rewriting (started|scheduled)
