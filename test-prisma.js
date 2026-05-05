const { PrismaClient } = require('@prisma/client');
console.log('Instantiating PrismaClient...');
try {
  const prisma = new PrismaClient({ log: ['info', 'warn', 'error'] });
  prisma.user.findMany().then(users => {
    console.log('Success, users:', users);
    process.exit(0);
  }).catch(err => {
    console.error('Query error:', err);
    process.exit(1);
  });
} catch (err) {
  console.error('Instantiation error:', err);
  process.exit(1);
}
