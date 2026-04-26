const redis = require('redis');

let isRedisConnected = false;

const connectRedis = async () => {
  redisClient = redis.createClient({
    url: process.env.REDIS_URL || 'redis://localhost:6379'
  });

  redisClient.on('error', (err) => {
    if (isRedisConnected) {
      console.log('Redis Client Error: Connection lost');
      isRedisConnected = false;
    }
  });

  try {
    await redisClient.connect();
    console.log('Redis Connected');
    isRedisConnected = true;
  } catch (error) {
    console.log('⚠️ Redis not found or connection failed. Running without cache.');
    isRedisConnected = false;
  }
};

const getRedisClient = () => (isRedisConnected ? redisClient : null);

module.exports = { connectRedis, getRedisClient };