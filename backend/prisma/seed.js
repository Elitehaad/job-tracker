const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash('password123', 10);

  const user = await prisma.user.upsert({
    where: { email: 'demo@example.com' },
    update: {},
    create: {
      email: 'demo@example.com',
      password: hashedPassword,
      name: 'Demo User',
      applications: {
        create: [
          { company: 'Google', role: 'Frontend Engineer', status: 'INTERVIEW', jobUrl: 'https://careers.google.com', location: 'Remote' },
          { company: 'Stripe', role: 'Full Stack Developer', status: 'PHONE_SCREEN', location: 'New York' },
          { company: 'Vercel', role: 'React Developer', status: 'APPLIED', location: 'Remote' },
          { company: 'Shopify', role: 'Node.js Engineer', status: 'REJECTED', location: 'Toronto' },
          { company: 'Linear', role: 'Software Engineer', status: 'OFFER', salary: '$150k', location: 'Remote' },
        ],
      },
    },
  });

  console.log('Seeded user:', user.email);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
