# title: Connect
# about: valkey-cli connects to 127.0.0.1:6379 unless told otherwise. With a command after the options it runs that command and exits; with no command it opens an interactive prompt.
valkey-cli PING  # local server, default port
#=> PONG
valkey-cli -h 127.0.0.1 -p 6379 PING  # host and port
#=> PONG
valkey-cli -u valkey://127.0.0.1:6379/0 PING  # URI: valkey://user:password@host:port/db
#=> PONG
valkey-cli -n 1 DBSIZE  # use database 1 instead of 0
#=> 0
valkey-cli -s /run/valkey/valkey.sock PING  # Unix socket instead of TCP
#! skip: needs a server listening on a Unix socket
valkey-cli --tls --cacert ca.crt -h cache.example.com PING  # TLS, verifying the server certificate
#! skip: needs a TLS server
valkey-cli -c -h 10.0.0.1 -p 7000 GET user:1  # cluster mode: follow MOVED and ASK redirects
#! skip: needs a cluster
valkey-cli -3 HELLO  # switch the connection to RESP3
#~> proto\s+3
valkey-cli --version
#~> ^valkey-cli \d+\.\d+\.\d+
