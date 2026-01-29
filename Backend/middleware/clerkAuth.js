import { createClerkClient } from '@clerk/clerk-sdk-node';

const clerkClient = createClerkClient({ secretKey: process.env.CLERK_SECRET_KEY });

// Ensure "export" keyword is present before const
export const requireClerkAuth = async (req, res, next) => {
  if (!req.auth?.userId) {
    return res.status(401).json({ error: 'Unauthorized - No valid session' });
  }
  next();
};

export const isAdmin = async (req, res, next) => {
  try {
    const userId = req.auth.userId;
    if (!userId) return res.status(401).json({ error: 'Unauthorized' });

    const user = await clerkClient.users.getUser(userId);
    
    if (user.publicMetadata?.role !== 'admin') {
      return res.status(403).json({ error: 'Forbidden: Admin access required' });
    }
    next();
  } catch (err) {
    console.error('[isAdmin Error]:', err);
    res.status(500).json({ error: 'Admin check failed' });
  }
};