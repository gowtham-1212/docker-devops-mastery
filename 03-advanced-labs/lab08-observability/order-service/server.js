import Fastify from 'fastify';
import mongoose from 'mongoose';

const fastify = Fastify({ 
  logger: { level: 'info' }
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

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/orders');

fastify.get('/orders', async (request, reply) => {
  fastify.log.info({ event: 'ORDER_LIST_FETCH', context: 'production' });
  return [{ id: 101, item: 'Kubernetes Mastery', status: 'shipped' }];
});

const start = async () => {
  try {
    await fastify.listen({ port: 5005, host: '0.0.0.0' });
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
