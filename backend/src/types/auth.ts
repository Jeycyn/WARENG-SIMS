export interface JwtPayload {
  id: string;
  email: string;
  role: 'Super Admin' | 'Administrator' | 'Content Editor' | string;
}

// Extend Express Request type globally to include the attached authenticated admin user
declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}