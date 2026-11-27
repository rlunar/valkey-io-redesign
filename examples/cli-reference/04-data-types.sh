# title: Hashes, lists, sets and sorted sets
# about: One line per everyday operation. Each command page in the reference has the full syntax.
valkey-cli HSET user:42 name Ann city Lima  # hash: fields of one object
#=> 2
valkey-cli HGET user:42 city
#=> Lima
valkey-cli HGETALL user:42
#=> name
#=> Ann
#=> city
#=> Lima
valkey-cli RPUSH queue:emails a@example.com b@example.com  # list: append to the tail
#=> 2
valkey-cli LPOP queue:emails  # take from the head (FIFO queue)
#=> a@example.com
valkey-cli LRANGE queue:emails 0 -1  # whole list
#=> b@example.com
valkey-cli SADD tags:post:1 valkey cache  # set: unique members
#=> 2
valkey-cli SISMEMBER tags:post:1 valkey
#=> 1
valkey-cli ZADD leaderboard 120 ann 95 bob 150 cy  # sorted set: members ordered by score
#=> 3
valkey-cli ZRANGE leaderboard 0 2 REV WITHSCORES  # top three, highest first
#=> cy
#=> 150
#=> ann
#=> 120
#=> bob
#=> 95
valkey-cli ZINCRBY leaderboard 10 bob
#=> 105
valkey-cli XADD events '*' type signup user 42  # stream: append an event, ID chosen by the server
#~> ^\d+-\d+$
valkey-cli XLEN events
#=> 1
