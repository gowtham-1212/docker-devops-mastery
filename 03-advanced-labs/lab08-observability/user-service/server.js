import Fastify from 'fastify';
import mongoose from 'mongoose';
import client from 'prom-client';

// ---------------------------------------------------------
// 1. PROMETHEUS SETUP
// ---------------------------------------------------------
// Create a Registry which registers the metrics
const register = new client.Registry();

// Optional: Enable default Node.js metrics (CPU, Memory, Event Loop delay)
client.collectDefaultMetrics({ register });

// Create a Custom Counter Metric
const httpRequestCounter = new client.Counter({
  name: 'user_http_requests_total',
  help: 'Total number of HTTP requests made to this service',
  labelNames: ['method', 'route', 'status_code', 'date_time'],
  registers: [register],
});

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

fastify.post('/users', async (request, reply) => {
  // Simulate an error
  const isError = Math.random() > 0.8; 
  if (isError) {
    // ERROR: Increment counter with 500 status
    httpRequestCounter.inc({ method: 'POST', route: '/users', status_code: 500, date_time: new Date().toLocaleString()  });
    return reply.status(500).send({ error: 'Failed to create order' });
  }

  // SUCCESS: Increment counter with 201 status
  httpRequestCounter.inc({ method: 'POST', route: '/users', status_code: 201, date_time: new Date().toLocaleString() });
  return reply.status(201).send({ message: 'Order processed' });
});

// ---------------------------------------------------------
// 3. THE /metrics ENDPOINT (For Prometheus to scrape)
// ---------------------------------------------------------
fastify.get('/metrics',{ logLevel: 'silent' }, async (request, reply) => {
  reply.header('Content-Type', register.contentType);
  // Return all gathered metrics to Prometheus
  return register.metrics(); 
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
