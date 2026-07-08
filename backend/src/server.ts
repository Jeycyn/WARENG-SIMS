import app from './app';
import { env } from './config/env';

const server = app.listen(env.PORT, () => {
  console.log(`🚀 School System Backend operational on http://localhost:${env.PORT}`);
});

process.on('unhandledRejection', (err: Error) => {
  console.error('💥 UNHANDLED REJECTION! Shutting down process...');
  console.error(err.name, err.message);
  server.close(() => {
    process.exit(1);
  });
});