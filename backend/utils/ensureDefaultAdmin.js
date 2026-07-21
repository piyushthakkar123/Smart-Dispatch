import Admin from '../models/Admin.js';

export const ensureDefaultAdmin = async () => {
  const count = await Admin.countDocuments();
  if (count > 0) return;

  await Admin.create({
    username: 'admin',
    email: 'admin@smartdispatch.com',
    password: 'Admin123'
  });

  console.log('Default admin created: admin@smartdispatch.com / Admin123');
};
