import Fastify from 'fastify';
import mongoose from 'mongoose';
import cors from '@fastify/cors';

const fastify = Fastify({ logger: true });

await fastify.register(cors);

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/mern-app';

mongoose.connect(MONGO_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

const UserSchema = new mongoose.Schema({
  name: String,
  email: String
});

const User = mongoose.model('User', UserSchema);

fastify.get('/api/users', async (request, reply) => {
  const users = await User.find();
  return users;
});

fastify.post('/api/users', async (request, reply) => {
  const user = new User(request.body);
  await user.save();
  return user;
});

const start = async () => {
  try {
    await fastify.listen({ port: 3000, host: '0.0.0.0' });
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
