const dotenv = require('dotenv');
const connectDB = require('./config/db');
const Project = require('./models/Project');
const Client = require('./models/Client');

const Contact = require('./models/Contact');
const Subscriber = require('./models/Subscriber');

dotenv.config();

const sampleProjects = [
  {
    imageUrl:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
    name: 'Digital Transformation Hub',
    description: 'Modern platform that streamlines operations and improves team collaboration.'
  },
  {
    imageUrl:
      'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80',
    name: 'Customer Success Suite',
    description: 'Analytics-driven workflow to keep clients engaged and retained.'
  },
  {
    imageUrl:
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80',
    name: 'Growth Marketing Stack',
    description: 'Campaign-ready dashboards built for high-performing marketing teams.'
  }
];

const sampleClients = [
  {
    imageUrl:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80',
    name: 'Aarav Mehta',
    designation: 'VP of Marketing, Horizon Labs',
    description: '“The team delivered a delightful experience that scaled with our growth.”'
  },
  {
    imageUrl:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80',
    name: 'Priya Sharma',
    designation: 'Head of Operations, NovaWorks',
    description: '“Our operations became smoother within weeks of launch.”'
  },
  {
    imageUrl:
      'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=800&q=80',
    name: 'Rohan Kapoor',
    designation: 'Product Lead, Insightly',
    description: '“Clear communication and crisp execution from day one.”'
  }
];

const seed = async () => {
  try {
    await connectDB();

    const projectCount = await Project.countDocuments();
    if (projectCount === 0) {
      await Project.insertMany(sampleProjects);
    }

    const clientCount = await Client.countDocuments();
    if (clientCount === 0) {
      await Client.insertMany(sampleClients);
    }

    const contactCount = await Contact.countDocuments();
    if (contactCount === 0) {
      await Contact.create({
        fullName: 'Demo Contact',
        email: 'demo@example.com',
        mobile: '9999999999',
        city: 'Mumbai'
      });
    }

    const subscriberCount = await Subscriber.countDocuments();
    if (subscriberCount === 0) {
      await Subscriber.create({ email: 'hello@example.com' });
    }

    console.log('Seed data inserted');
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed', error);
    process.exit(1);
  }
};

seed();
