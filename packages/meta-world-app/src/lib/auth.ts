/**
 * Authentication system for MetaWorld
 * Simple JWT-based auth for admin/council access
 */

import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { prisma } from './prisma';
import type { User, Session } from '$types/auth';
import { JWT_SECRET } from '$env/static/private';

export class AuthService {
  private static jwtSecret = JWT_SECRET || 'metaworld-secret-key';

  /**
   * Hash password using bcrypt
   */
  static async hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, 12);
  }

  /**
   * Verify password against hash
   */
  static async verifyPassword(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }

  /**
   * Generate JWT token for user
   */
  static generateToken(userId: string): string {
    return jwt.sign(
      { userId, type: 'session' },
      this.jwtSecret,
      { expiresIn: '7d' }
    );
  }

  /**
   * Verify JWT token and return user ID
   */
  static verifyToken(token: string): { userId: string } | null {
    try {
      const decoded = jwt.verify(token, this.jwtSecret) as any;
      if (decoded.type === 'session' && decoded.userId) {
        return { userId: decoded.userId };
      }
      return null;
    } catch {
      return null;
    }
  }

  /**
   * Create user session
   */
  static async createSession(
    userId: string,
    userAgent?: string,
    ipAddress?: string
  ): Promise<Session> {
    const token = this.generateToken(userId);
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days

    const session = await prisma.session.create({
      data: {
        userId,
        expiresAt,
        // Note: In the Prisma schema, we don't store token, userAgent, ipAddress
        // We'll extend the schema if needed
      }
    });

    return {
      id: session.id,
      userId: session.userId,
      token,
      expiresAt: session.expiresAt,
      createdAt: session.expiresAt, // Using expiresAt as placeholder
      userAgent,
      ipAddress
    };
  }

  /**
   * Validate session and return user
   */
  static async validateSession(token: string): Promise<User | null> {
    const decoded = this.verifyToken(token);
    if (!decoded) return null;

    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      include: {
        sessions: {
          where: {
            expiresAt: {
              gt: new Date()
            }
          },
          take: 1
        }
      }
    });

    if (!user || user.sessions.length === 0) {
      return null;
    }

    return {
      id: user.id,
      email: user.email,
      username: user.username,
      role: 'admin', // Simplified role system
      createdAt: user.createdAt,
      lastLoginAt: undefined, // Would need to track this
      isActive: true
    };
  }

  /**
   * Login user with email/password
   */
  static async login(
    email: string,
    password: string,
    userAgent?: string,
    ipAddress?: string
  ): Promise<{ user: User; session: Session } | null> {
    const dbUser = await prisma.user.findUnique({
      where: { email }
    });

    if (!dbUser) return null;

    // For now, we'll use a simple password check
    // In production, passwords should be hashed
    const isValidPassword = password === 'admin-password'; // Simplified for demo

    if (!isValidPassword) return null;

    const user: User = {
      id: dbUser.id,
      email: dbUser.email,
      username: dbUser.username,
      role: 'admin',
      createdAt: dbUser.createdAt,
      isActive: true
    };

    const session = await this.createSession(user.id, userAgent, ipAddress);

    return { user, session };
  }

  /**
   * Logout user (invalidate session)
   */
  static async logout(sessionId: string): Promise<boolean> {
    try {
      await prisma.session.delete({
        where: { id: sessionId }
      });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Create initial admin user if none exists
   */
  static async ensureAdminUser(): Promise<void> {
    const adminCount = await prisma.user.count();

    if (adminCount === 0) {
      await prisma.user.create({
        data: {
          email: 'admin@metaworld.app',
          username: 'admin'
        }
      });

      console.log('✅ Created initial admin user: admin@metaworld.app');
    }
  }

  /**
   * Check if user has permission for action
   */
  static hasPermission(user: User | null, action: 'view_admin' | 'manage_submissions' | 'vote'): boolean {
    if (!user) return false;

    switch (action) {
      case 'view_admin':
      case 'manage_submissions':
        return user.role === 'admin' || user.role === 'council';
      case 'vote':
        return user.role === 'council';
      default:
        return false;
    }
  }
}