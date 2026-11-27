# title: Cluster
# about: The --cluster commands create and manage a Valkey Cluster from any machine that can reach the nodes. Add -c to ordinary commands so valkey-cli follows redirects to the node that owns each key.
valkey-cli --cluster create 10.0.0.1:7000 10.0.0.2:7000 10.0.0.3:7000 10.0.0.4:7000 10.0.0.5:7000 10.0.0.6:7000 --cluster-replicas 1  # 3 primaries, 1 replica each
#! skip: needs six cluster-enabled nodes
valkey-cli --cluster check 10.0.0.1:7000  # slot coverage and node agreement
#! skip: needs a cluster
valkey-cli --cluster info 10.0.0.1:7000  # keys and slots per primary
#! skip: needs a cluster
valkey-cli --cluster add-node 10.0.0.7:7000 10.0.0.1:7000  # add an empty primary
#! skip: needs a cluster
valkey-cli --cluster rebalance 10.0.0.1:7000 --cluster-use-empty-primaries  # move slots onto new primaries
#! skip: needs a cluster
valkey-cli -c -h 10.0.0.1 -p 7000 SET user:1 Ann  # cluster mode: follows MOVED to the right node
#! skip: needs a cluster
valkey-cli -h 10.0.0.1 -p 7000 CLUSTER INFO  # cluster_state, slots assigned, known nodes
#! skip: needs a cluster
valkey-cli CLUSTER KEYSLOT user:1  # which of the 16384 slots a key maps to
#=> 10778
valkey-cli CLUSTER KEYSLOT '{user:1}:cart'  # a hash tag keeps related keys in one slot
#=> 10778
