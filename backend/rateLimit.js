const requests = new Map();

export default (req, res, next) => {
  const userId = req.user.username;
  const now = Date.now();
  const windowMs = 60000; // 1 minute
  const maxRequests = 30;

  if (!requests.has(userId)) {
    requests.set(userId, []);
  }

  const userRequests = requests.get(userId);
  const recentRequests = userRequests.filter(time => now - time < windowMs);
  
  if (recentRequests.length >= maxRequests) {
    return res.status(429).json({ error: 'Too many requests' });
  }

  recentRequests.push(now);
  requests.set(userId, recentRequests);
  next();
};