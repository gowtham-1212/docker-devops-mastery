import Fastify from 'fastify';

const fastify = Fastify({ logger: true });

fastify.get('/api/orders', async (request, reply) => {
  return {
    service: 'Order Service',
    orders: [
      { id: 'ORD-101', item: 'Docker Mastery', status: 'shipped' },
      { id: 'ORD-102', item: 'Kubernetes Advanced', status: 'pending' }
    ],
    timestamp: new Date().toISOString()
  };
});

fastify.get('/health', async () => ({ status: 'UP' }));

const start = async () => {
  try {
    await fastify.listen({ port: 3001, host: '0.0.0.0' });
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
