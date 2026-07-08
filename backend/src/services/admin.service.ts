import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { AdminRepository } from '../repositories/admin.repository.js';
import { env } from '../config/env.js';
import { AppError } from '../utils/appError.js';

const adminRepository = new AdminRepository();

export class AdminService {
  async loginAdmin(email: string, password: string) {
    const admin = await adminRepository.findByEmail(email);
    if (!admin) {
      throw new AppError('Invalid email or password combination', 401);
    }

    const isPasswordCorrect = await bcrypt.compare(password, admin.passwordHash);
    if (!isPasswordCorrect) {
      throw new AppError('Invalid email or password combination', 401);
    }

    // Refresh last logged timestamp on database async
    await adminRepository.updateLastLogin(admin.id);

    // Construct security payload
    const token = jwt.sign(
      { id: admin.id.toString(), email: admin.email, role: admin.role },
      env.JWT_SECRET,
      { expiresIn: env.JWT_EXPIRES_IN }
    );

    return {
      token,
      admin: {
        id: admin.id,
        fullName: admin.fullName,
        email: admin.email,
        role: admin.role,
        profilePhoto: admin.profilePhoto,
      },
    };
  }
}