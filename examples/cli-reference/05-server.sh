# title: Inspect the server
# about: INFO sections, client lists and the slow log answer most "what is the server doing?" questions without extra tools.
valkey-cli INFO server | grep valkey_version  # one field from an INFO section
#~> ^valkey_version:\d+\.\d+\.\d+
valkey-cli INFO memory | grep -E '^(used_memory_human|maxmemory_human):'  # memory in use and the limit
#~> used_memory_human:\S+\s+maxmemory_human:\S+
valkey-cli INFO keyspace  # keys per database
#~> # Keyspace
valkey-cli CONFIG GET maxmemory*  # read settings, wildcards allowed
#~> maxmemory-policy
valkey-cli CONFIG SET maxmemory-policy allkeys-lru  # change a setting at runtime
#=> OK
valkey-cli CONFIG REWRITE  # save runtime changes to valkey.conf
#! skip: the container image starts without a config file
valkey-cli CLIENT LIST  # every connection: address, idle time, last command
#~> addr=\S+.*cmd=client\|list
valkey-cli SLOWLOG GET 5  # the five most recent slow commands
#~> ^$|^\d+
valkey-cli LATENCY DOCTOR  # a plain-language latency report
#~> [Ll]atency
valkey-cli --latency --raw  # sample round-trip latency for one second: min max avg samples
#~> ^\d+ \d+ [\d.]+ \d+$
valkey-cli --stat  # live summary every second: keys, memory, clients, requests
#! skip: runs until Ctrl-C
valkey-cli MONITOR  # print every command the server receives (heavy; debugging only)
#! skip: runs until Ctrl-C
