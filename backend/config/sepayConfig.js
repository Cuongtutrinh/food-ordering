// Cấu hình SePay API
const SEPAY_CONFIG = {
    API_URL: 'https://my.sepay.vn/userapi',
    API_TOKEN: 'REMOVED',
    ACCOUNT_NUMBER: process.env.BANK_ACCOUNT // Số tài khoản MB của bạn
};

module.exports = SEPAY_CONFIG;