import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
})

export async function sendVerificationEmail(email: string, username: string, token: string) {
  const verifyUrl = `${process.env.NEXT_PUBLIC_APP_URL}/verify-email?token=${token}`

  await transporter.sendMail({
    from: `BetProHQ <${process.env.EMAIL_FROM}>`,
    to: email,
    subject: '✅ Verify your BetProHQ account',
    html: `
      <div style="font-family:sans-serif;max-width:480px;margin:0 auto;background:#1a0533;color:#fff;border-radius:16px;overflow:hidden;">
        <div style="background:linear-gradient(135deg,#c2185b,#9c27b0);padding:32px;text-align:center;">
          <h1 style="margin:0;font-size:28px;color:#fff;">BetProHQ</h1>
          <p style="margin:8px 0 0;color:rgba(255,255,255,0.8);">The UK's Best Bingo Community</p>
        </div>
        <div style="padding:32px;">
          <h2 style="color:#f5c518;margin-top:0;">Hi ${username}! 🎉</h2>
          <p style="color:rgba(255,255,255,0.8);line-height:1.6;">
            Thanks for joining BetProHQ! Click the button below to verify your email address and activate your account.
          </p>
          <div style="text-align:center;margin:32px 0;">
            <a href="${verifyUrl}"
              style="background:linear-gradient(135deg,#f5c518,#ff9800);color:#1a0533;text-decoration:none;padding:14px 32px;border-radius:10px;font-weight:900;font-size:16px;display:inline-block;">
              ✅ VERIFY MY EMAIL
            </a>
          </div>
          <p style="color:rgba(255,255,255,0.5);font-size:13px;">
            This link expires in 24 hours. If you didn't create an account, you can safely ignore this email.
          </p>
        </div>
        <div style="padding:16px 32px;background:rgba(0,0,0,0.3);text-align:center;">
          <p style="color:rgba(255,255,255,0.4);font-size:11px;margin:0;">
            18+ · BeGambleAware.org · BetProHQ Limited
          </p>
        </div>
      </div>
    `,
  })
}

export async function sendPasswordResetEmail(email: string, username: string, token: string) {
  const resetUrl = `${process.env.NEXT_PUBLIC_APP_URL}/reset-password?token=${token}`
  await transporter.sendMail({
    from: `BetProHQ <${process.env.EMAIL_FROM}>`,
    to: email,
    subject: '🔐 Reset your BetProHQ password',
    html: `
      <div style="font-family:sans-serif;max-width:480px;margin:0 auto;">
        <h2>Hi ${username},</h2>
        <p>You requested a password reset. Click below to reset it:</p>
        <a href="${resetUrl}" style="background:#e91e8c;color:#fff;padding:12px 24px;border-radius:8px;text-decoration:none;display:inline-block;font-weight:700;">
          RESET PASSWORD
        </a>
        <p style="font-size:12px;color:#999;">Link expires in 1 hour. Ignore if you didn't request this.</p>
      </div>
    `,
  })
}
