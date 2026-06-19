import Fastify from 'fastify';
import mongoose from 'mongoose';

// Fastify has built-in pino logger which outputs structured JSON logs.
// This is perfect for Loki/Grafana parsing.
const fastify = Fastify({ 
  logger: {
    level: 'info',
    serializers: {
      req(request) {
        return {
          method: request.method,
          url: request.url,
          hostname: request.hostname,
          remoteAddress: request.ip,
        };
      }
    }
  }
});

// Enable CORS (Cross-Origin Resource Sharing)
fastify.addHook('onRequest', async (request, reply) => {
  reply.header('Access-Control-Allow-Origin', '*');
  reply.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  reply.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (request.method === 'OPTIONS') {
    return reply.status(200).send();
  }
});

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/users');

fastify.get('/users', async (request, reply) => {
  fastify.log.info({ event: 'USER_LIST_FETCH', user_agent: request.headers['user-agent'] });
  return [{ id: 1, name: 'DevOps Engineer' }];
});

const start = async () => {
  try {
    await fastify.listen({ port: 5004, host: '0.0.0.0' });
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
