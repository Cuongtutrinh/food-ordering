const crypto = require('crypto');

// SePay gửi header: Authorization: Apikey <key>
module.exports = (req, res, next) => {
  const secret = process.env.SEPAY_WEBHOOK_KEY;
  if (!secret) {
    console.error('SEPAY_WEBHOOK_KEY chưa được cấu hình, từ chối webhook');
    return res.status(503).json({ success: false, message: 'Webhook chưa được cấu hình' });
  }

  const received = Buffer.from(req.headers.authorization || '');
  const expected = Buffer.from(`Apikey ${secret}`);
  if (received.length !== expected.length || !crypto.timingSafeEqual(received, expected)) {
    return res.status(401).json({ success: false, message: 'Không có quyền truy cập' });
  }
  next();
};
