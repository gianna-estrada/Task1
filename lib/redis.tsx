import { createClient } from "redis";

const redis = createClient({
  url: process.env.REDIS_URL,
});

redis.on("error", (err) => {
  console.error("Redis Client Error:", err);
});

const globalForRedis = globalThis as unknown as {
  redis: ReturnType<typeof createClient> | undefined;
};

const client = globalForRedis.redis ?? redis;

export async function connectRedis() {
  if (!client.isOpen) {
    await client.connect();
  }

  return client;
}

export default client;