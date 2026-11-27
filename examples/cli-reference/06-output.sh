# title: Scripts and output formats
# about: When output goes to a pipe or a file, valkey-cli prints raw values with no (integer) or quotes. These options control the format and feed it input.
#. valkey-cli HSET user:1 name Ann city Lima
#. valkey-cli RPUSH colors red green
#. valkey-cli SET greeting hi
valkey-cli --no-raw LRANGE colors 0 -1  # the interactive format, even in a pipe
#=> 1) "red"
#=> 2) "green"
valkey-cli --csv LRANGE colors 0 -1
#=> "red","green"
valkey-cli --json HGETALL user:1
#=> {"name":"Ann","city":"Lima"}
valkey-cli -r 3 INCR visits  # run a command 3 times
#=> 1
#=> 2
#=> 3
valkey-cli -r 5 -i 1 INFO stats | grep instantaneous_ops_per_sec  # repeat once per second
#! skip: takes five seconds
echo -n "body text" | valkey-cli -x SET note  # last argument read from stdin
#=> OK
valkey-cli -e INCR note || echo "failed: $?"  # -e: exit non-zero when the command fails
#~> ERR value is not an integer.*\nfailed: 1
printf 'SET k1 v1\nSET k2 v2\n' | valkey-cli  # one command per line from a file or pipe
#=> OK
#=> OK
printf '*3\r\n$3\r\nSET\r\n$1\r\nk\r\n$1\r\nv\r\n' | valkey-cli --pipe  # bulk load raw RESP, fastest way to import
#~> errors: 0, replies: 1
echo "return server.call('GET', KEYS[1])" > get.lua && valkey-cli --eval get.lua greeting  # run a Lua script; keys before the comma, arguments after
#=> hi
