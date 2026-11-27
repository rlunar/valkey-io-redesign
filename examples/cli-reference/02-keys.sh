# title: Strings and keys
# about: Every key has a type, an optional expiry and a name you choose. A colon-separated naming scheme such as user:42 keeps keys easy to find later.
valkey-cli SET greeting "Hello, Valkey"  # create or overwrite a string
#=> OK
valkey-cli GET greeting
#=> Hello, Valkey
valkey-cli SET session:42 active EX 3600  # with a one-hour expiry
#=> OK
valkey-cli SET lock:job:7 worker-1 NX EX 30  # only if it does not exist (a simple lock)
#=> OK
valkey-cli TTL session:42  # seconds left; -1 means no expiry, -2 means no key
#~> ^3[56]\d\d$
valkey-cli PERSIST session:42  # remove the expiry
#=> 1
valkey-cli INCR page:views  # atomic counter; creates the key at 0
#=> 1
valkey-cli INCRBY page:views 10
#=> 11
valkey-cli MSET user:1:name Ann user:2:name Bob  # several keys in one round trip
#=> OK
valkey-cli MGET user:1:name user:2:name
#=> Ann
#=> Bob
valkey-cli EXISTS greeting session:42 missing  # how many of these keys exist
#=> 2
valkey-cli TYPE greeting
#=> string
valkey-cli RENAME greeting welcome
#=> OK
valkey-cli DEL welcome lock:job:7  # delete, returns how many were removed
#=> 2
valkey-cli UNLINK session:42  # delete and free memory in the background
#=> 1
