import bcrypt from 'bcryptjs';
import { dbConnect } from '../config/dbConnect.js';
import { getEnv } from '../config/env.js';
import User from '../models/User.js';
import { signToken } from '../utils/jwtHelper.js';
import { HttpError } from '../middlewares/verifyAdmin.js';

export async function loginAdmin({ email, password }) {
  await dbConnect();
  const normalizedEmail = email.toLowerCase().trim();
  const { ADMIN_EMAIL, ADMIN_PASSWORD } = getEnv();

  let user = await User.findOne({ email: normalizedEmail });

  // Bootstrap admin user automatically on first login if DB has no users yet
  if (!user && normalizedEmail === ADMIN_EMAIL.toLowerCase()) {
    const existingCount = await User.countDocuments();
    if (existingCount === 0 && password === ADMIN_PASSWORD) {
      const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 12);
      user = await User.create({
        name: 'Alaa Qrajah',
        email: normalizedEmail,
        passwordHash,
        role: 'admin',
      });
    }
  }

  if (!user) {
    throw new HttpError('Invalid email or password', 401);
  }

  const isValid = await bcrypt.compare(password, user.passwordHash);
  if (!isValid) {
    throw new HttpError('Invalid email or password', 401);
  }

  const token = await signToken({
    sub: user._id.toString(),
    email: user.email,
    name: user.name,
    role: user.role,
  });

  return {
    token,
    user: {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
}
