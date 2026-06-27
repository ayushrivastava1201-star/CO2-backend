const { createClient } = require("redis");

const client = createClient({
  username: "default",
  password: process.env.REDIS_PASSWORD,
  socket: {
    host: "redis-10369.crce286.ap-south-1-1.ec2.cloud.redislabs.com",
    port: 10369,
  },
});

module.exports = client;
