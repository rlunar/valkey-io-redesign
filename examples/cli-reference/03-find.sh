# title: Find and size keys
# about: Use --scan, which walks the keyspace in small batches with SCAN, rather than KEYS *, which blocks the server until it has listed every key.
#. valkey-cli MSET user:1 Ann user:2 Bob order:7 book tmp:a 1 tmp:b 2
#. valkey-cli RPUSH queue:jobs a b c
valkey-cli --scan --pattern 'user:*'  # list matching keys without blocking the server
#~> ^user:[12]\nuser:[12]$
valkey-cli --scan --pattern 'user:*' | wc -l  # count them
#=> 2
valkey-cli --scan --pattern 'tmp:*' | xargs -r valkey-cli UNLINK  # delete keys by pattern
#~> ^1\n1$|^2$
valkey-cli DBSIZE  # number of keys in the current database
#=> 4
valkey-cli MEMORY USAGE queue:jobs  # bytes used by one key
#~> ^\d+$
valkey-cli OBJECT ENCODING queue:jobs  # how the value is stored internally
#=> listpack
valkey-cli --bigkeys  # the key with the most elements, per type
#~> Biggest +list found '"queue:jobs"' has 3 items
valkey-cli --memkeys  # the key using the most memory, per type
#~> Biggest +list found '"queue:jobs"' has \d+ bytes
