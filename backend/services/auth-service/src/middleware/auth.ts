import { Request, Response, NextFunction } from 'express';
import { SecurityUtils } from '@/utils/security';
import { PrismaClient } from '@prisma/client';
import { createError } from './errorHandler';

const databaseUrl = process.env.DATABASE_URL || "postgres://cd5f5b67fa0e94337c209109319754f47937df0a9bf4d378bd6894bbe9329e70:sk_FlIyNYA_kzbTmmxAf7SQp@db.prisma.io:5432/postgres?sslmode=require";

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: databaseUrl,
    },
  },
});

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
    username: string;
    roles: string[];
    permissions: string[];
  };
}

export const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw createError('Access token required', 401);
    }

    const token = authHeader.substring(7);
    const decoded = SecurityUtils.verifyToken(token);

    // Verify user exists and is active
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      include: {
        userRoles: {
          include: {
            role: {
              include: {
                rolePermissions: {
                  include: {
                    permission: true
                  }
                }
              }
            }
          }
        }
      }
    });

    if (!user || !user.isActive) {
      throw createError('User not found or inactive', 401);
    }

    // Extract roles and permissions
    const roles = user.userRoles.map((ur: any) => ur.role.name);
    const permissions = user.userRoles.flatMap((ur: any) => 
      ur.role.rolePermissions.map((rp: any) => rp.permission.name)
    );

    (req as AuthenticatedRequest).user = {
      id: user.id,
      email: user.email,
      username: user.username,
      roles,
      permissions
    };

    next();
  } catch (error) {
    next(error);
  }
};

export const authorize = (requiredPermissions: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const authenticatedReq = req as AuthenticatedRequest;
    
    if (!authenticatedReq.user) {
      return next(createError('Authentication required', 401));
    }

    const userPermissions = authenticatedReq.user.permissions;
    const hasPermission = requiredPermissions.every(permission => 
      userPermissions.includes(permission)
    );

    if (!hasPermission) {
      return next(createError('Insufficient permissions', 403));
    }

    next();
  };
};

export const requireRole = (requiredRoles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const authenticatedReq = req as AuthenticatedRequest;
    
    if (!authenticatedReq.user) {
      return next(createError('Authentication required', 401));
    }

    const userRoles = authenticatedReq.user.roles;
    const hasRole = requiredRoles.some(role => userRoles.includes(role));

    if (!hasRole) {
      return next(createError('Insufficient role privileges', 403));
    }

    next();
  };
};
