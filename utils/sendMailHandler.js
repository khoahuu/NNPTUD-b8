let nodemailer = require('nodemailer')
const transporter = nodemailer.createTransport({
    host: "sandbox.smtp.mailtrap.io",
    port: 2525,
    secure: false,
    auth: {
        user: "9c5b2c3a74cc7a",
        pass: "c99fe5d64803a9",
    },
});
module.exports = {
    sendMail: async function (to, url) {
        await transporter.sendMail({
            from: '"admin@" <admin@nnptud.com>',
            to: to,
            subject: "mail reset passwrod",
            text: "lick vo day de doi passs",
            html: "lick vo <a href=" + url + ">day</a> de doi passs",
        });
    },
    sendPasswordMail: async function (to, username, password) {
        await transporter.sendMail({
            from: '"Admin" <admin@nnptud.com>',
            to: to,
            subject: "Tài khoản của bạn đã được tạo",
            html: `<p>Xin chào <b>${username}</b>,</p><p>Tài khoản của bạn đã được tạo thành công.</p><p>Mật khẩu: <b>${password}</b></p><p>Vui lòng đổi mật khẩu sau khi đăng nhập.</p>`,
        });
    }
}