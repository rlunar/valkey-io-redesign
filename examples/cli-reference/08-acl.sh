# title: Users and access control
# about: ACL users limit who can run which commands on which keys. Pass passwords through VALKEYCLI_AUTH or --askpass, not -a, so they stay out of shell history and process lists.
valkey-cli ACL SETUSER app on '>s3cret-pass' '~app:*' '+@read' '+@write' '-@dangerous'  # read/write on app:* keys only
#=> OK
VALKEYCLI_AUTH=s3cret-pass valkey-cli --user app SET app:config v1  # log in as that user
#=> OK
VALKEYCLI_AUTH=s3cret-pass valkey-cli --user app GET other:key  # a key outside app:* is refused
#~> NOPERM
VALKEYCLI_AUTH=s3cret-pass valkey-cli --user app ACL WHOAMI  # ACL commands are refused too
#~> NOPERM
valkey-cli --user app --askpass PING  # type the password at a masked prompt
#! skip: needs a terminal
valkey-cli ACL WHOAMI
#=> default
valkey-cli ACL LIST  # every user and its rules
#~> user app on .*~app:\*
valkey-cli ACL LOG 1  # the most recent refused command
#~> reason
valkey-cli ACL DELUSER app
#=> 1
