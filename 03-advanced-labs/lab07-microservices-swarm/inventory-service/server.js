import Fastify from 'fastify';

const fastify = Fastify({ logger: true });

fastify.get('/api/inventory', async (request, reply) => {
  return {
    service: 'Inventory Service',
    stock: [
      { item: 'Docker Mastery', count: 45 },
      { item: 'Kubernetes Advanced', count: 12 }
    ]
  };
});

fastify.get('/health', async () => ({ status: 'UP' }));

const start = async () => {
  try {
    await fastify.listen({ port: 3002, host: '0.0.0.0' });
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
