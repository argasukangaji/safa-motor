'use strict';

function createRequireAdmin(adminUsername, adminTokenSecret) {
  return function requireAdmin(req, res, next) {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
    const expectedToken = Buffer.from(`${adminUsername}:${adminTokenSecret}`).toString('base64');

    if (!token || token !== expectedToken) {
      return res.status(401).json({ message: 'Akses ditolak. Login admin diperlukan.' });
    }

    return next();
  };
}

module.exports = createRequireAdmin;
