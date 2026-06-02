# Redis Practice Repo

This repository contains a set of small, focused Node.js + Redis practice projects. Each folder is a runnable example demonstrating common Redis patterns and integrations.

Projects
- 01 foundation of redis — basic Redis commands and learning exercises
- 02 redis setup — initial setup and simple examples
- 04_LoginWithTTL — login/session examples using TTL
- 05_user_profile_cacheVsHash — cache vs. hash strategies for user profiles
- 06_email_queue_redis_list — simple email queue using Redis lists
- 07_order_confirmation_with_bullMq — order confirmation workflow using BullMQ
- RedisBasic_SiteBanner — caching a site banner example

Prerequisites
- Node.js (LTS recommended)
- A running Redis server (local or via Docker)

Quick start
1. Start Redis using Docker Compose (if you use the included compose file):

```bash
docker compose up -d
# or, if your system uses the older CLI:
docker-compose up -d
```

2. Run an example project (repeat for the folder you want to try):

```bash
cd "07_order_confirmation_with_bullMq"
npm install
# then run the project (use the project-specific start command if present):
npm start
# or
node index.js
```

Notes
- Some projects place entry points under `src/` — check the folder and use `node src/index.js` if needed.
- Adjust Redis connection settings in each project if your Redis instance is not on the default host/port.

Redis methods used
This repo demonstrates common Redis commands you'll see in the examples below. Replace `client` with your Redis client instance (e.g. node-redis, ioredis).

- SET / GET (string keys)
	- CLI:
		- `SET mykey "value"`
		- `GET mykey`
	- Node (async):
		- `await client.set('mykey', 'value')`
		- `const v = await client.get('mykey')`

- HSET / HGETALL (hashes)
	- CLI:
		- `HSET user:1 name "Alice" age "30"`
		- `HGETALL user:1`
	- Node:
		- `await client.hSet('user:1', 'name', 'Alice')`
		- `const user = await client.hGetAll('user:1')`

- EXPIRE / TTL (key expiry)
	- CLI: `EXPIRE mykey 3600` / `TTL mykey`
	- Node: `await client.expire('mykey', 3600)` / `const ttl = await client.ttl('mykey')`

- LPUSH / RPOP (lists — simple queue)
	- CLI: `LPUSH email_queue '{"to":"me@example.com","body":"..."}'`
	- Node: `await client.lPush('email_queue', JSON.stringify(msg))` / `const job = await client.rPop('email_queue')`

- Note on BullMQ
	- Some projects use BullMQ which manages job queues on top of Redis; check `07_order_confirmation_with_bullMq` for usage patterns.

Popular Redis commands
Below are additional commonly used Redis commands with CLI and Node examples. These patterns appear across the examples in this repo.

- Keys & metadata
	- CLI: `DEL mykey`, `EXISTS mykey`, `TYPE mykey`
	- Node: `await client.del('mykey')`, `await client.exists('mykey')`

- Strings (multi)
	- CLI: `MSET k1 v1 k2 v2`, `MGET k1 k2`
	- Node: `await client.mSet({ k1: 'v1', k2: 'v2' })`, `await client.mGet(['k1','k2'])`

- Counters
	- CLI: `INCR counter`, `INCRBY counter 10`, `DECR counter`
	- Node: `await client.incr('counter')`, `await client.incrBy('counter', 10)`

- Hashes (multi-field)
	- CLI: `HMSET user:1 name Alice age 30`, `HMGET user:1 name age`
	- Node: `await client.hSet('user:1', { name: 'Alice', age: '30' })`, `await client.hMGet('user:1', ['name','age'])`

- Sets
	- CLI: `SADD tags red blue`, `SMEMBERS tags`, `SISMEMBER tags red`
	- Node: `await client.sAdd('tags', ['red','blue'])`, `await client.sMembers('tags')`

- Sorted Sets
	- CLI: `ZADD leaderboard 100 "alice"`, `ZRANGE leaderboard 0 -1 WITHSCORES`
	- Node: `await client.zAdd('leaderboard', { score: 100, value: 'alice' })`, `await client.zRangeWithScores('leaderboard', 0, -1)`

- Lists (queue patterns)
	- CLI: `LPUSH queue item`, `BRPOP queue 0`
	- Node: `await client.lPush('queue', 'item')`, `await client.bRPop('queue', 0)`

- Pub/Sub
	- CLI: `PUBLISH channel "msg"`, `SUBSCRIBE channel`
	- Node (publisher): `await client.publish('channel', 'msg')`
	- Node (subscriber): use a separate client and `subscribe('channel', cb)` to receive messages.

- Streams (XADD/XREAD)
	- CLI: `XADD mystream * field1 val1`, `XREAD BLOCK 0 STREAMS mystream $`
	- Node: use `xAdd`, `xRead` (check client docs) for producer/consumer patterns used in advanced examples.

- Transactions & optimistic locking
	- CLI: `MULTI ... EXEC`, `WATCH key`
	- Node: use `multi()` / `exec()` or higher-level client transaction helpers.

- Scripting
	- CLI: `EVAL "return redis.call('GET', KEYS[1])" 1 mykey`
	- Node: `await client.eval(script, { keys: ['mykey'], arguments: [] })`

Contributing
- Fork, add improvements or fixes, and open a PR. Feedback and issues welcome.

License
- MIT
