import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const resend = new Resend(process.env.RESEND_API_KEY);

const bodySchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  company: z.string().optional(),
  message: z.string().min(10),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = bodySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Dữ liệu không hợp lệ." }, { status: 400 });
    }

    const { name, email, company, message } = parsed.data;
    const toEmail = process.env.CONTACT_TO_EMAIL ?? "Thhuong06@gmail.com";

    const { error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL ?? "portfolio@resend.dev",
      to: toEmail,
      replyTo: email,
      subject: `[Portfolio] Liên hệ mới từ ${name}${company ? ` — ${company}` : ""}`,
      html: `
        <div style="font-family: 'Be Vietnam Pro', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f8f4e9; border-radius: 16px; overflow: hidden;">
          <div style="background: linear-gradient(135deg, #1A3C2B, #2D6A4F); padding: 32px 40px;">
            <h1 style="color: #F5C518; font-size: 22px; margin: 0;">📩 Liên hệ mới từ Portfolio</h1>
            <p style="color: rgba(200,230,213,0.8); margin: 8px 0 0; font-size: 14px;">tranhoaihuong.vercel.app</p>
          </div>
          <div style="padding: 32px 40px;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px 0; color: #8B5E3C; font-size: 13px; font-weight: 600; width: 120px; vertical-align: top;">Họ tên</td>
                <td style="padding: 10px 0; color: #1A3C2B; font-size: 15px; font-weight: 600;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #8B5E3C; font-size: 13px; font-weight: 600; vertical-align: top;">Email</td>
                <td style="padding: 10px 0;"><a href="mailto:${email}" style="color: #2D6A4F; text-decoration: none;">${email}</a></td>
              </tr>
              ${
                company
                  ? `<tr>
                <td style="padding: 10px 0; color: #8B5E3C; font-size: 13px; font-weight: 600; vertical-align: top;">Công ty</td>
                <td style="padding: 10px 0; color: #1A3C2B;">${company}</td>
              </tr>`
                  : ""
              }
              <tr>
                <td style="padding: 10px 0; color: #8B5E3C; font-size: 13px; font-weight: 600; vertical-align: top;">Nội dung</td>
                <td style="padding: 10px 0; color: #1A3C2B; line-height: 1.6; white-space: pre-wrap;">${message}</td>
              </tr>
            </table>
            <div style="margin-top: 28px; padding: 16px; background: #E8F5EE; border-radius: 10px; border-left: 4px solid #2D6A4F;">
              <p style="margin: 0; font-size: 13px; color: #2D6A4F;">
                💡 Reply trực tiếp email này để trả lời <strong>${name}</strong>
              </p>
            </div>
          </div>
          <div style="padding: 20px 40px; background: #EDE8D5; text-align: center;">
            <p style="margin: 0; font-size: 12px; color: #8B5E3C;">
              Trần Hoài Hưởng — NCO BVTV · ĐBSCL · ADC
            </p>
          </div>
        </div>
      `,
    });

    if (error) {
      console.error("[Resend Error]", error);
      return NextResponse.json({ error: "Không thể gửi email. Vui lòng thử lại." }, { status: 500 });
    }

    // Also send confirmation email to sender
    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL ?? "portfolio@resend.dev",
      to: email,
      subject: `[Xác nhận] Đã nhận tin nhắn của bạn — Trần Hoài Hưởng`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f8f4e9; border-radius: 16px; overflow: hidden;">
          <div style="background: linear-gradient(135deg, #1A3C2B, #2D6A4F); padding: 32px 40px;">
            <h1 style="color: #F5C518; font-size: 22px; margin: 0;">✅ Đã nhận tin nhắn của bạn!</h1>
          </div>
          <div style="padding: 32px 40px;">
            <p style="color: #1A3C2B; line-height: 1.7;">Xin chào <strong>${name}</strong>,</p>
            <p style="color: #4A5568; line-height: 1.7;">
              Cảm ơn bạn đã liên hệ. Tôi đã nhận được tin nhắn và sẽ phản hồi sớm nhất có thể — thường trong vòng 24h.
            </p>
            <div style="margin: 24px 0; padding: 16px 20px; background: #E8F5EE; border-radius: 10px; border-left: 4px solid #2D6A4F;">
              <p style="margin: 0 0 6px; font-size: 13px; color: #8B5E3C; font-weight: 600;">Nội dung đã gửi:</p>
              <p style="margin: 0; color: #1A3C2B; font-size: 14px; white-space: pre-wrap;">${message}</p>
            </div>
            <p style="color: #4A5568; font-size: 14px;">
              Trân trọng,<br/>
              <strong style="color: #2D6A4F;">Trần Hoài Hưởng</strong><br/>
              <span style="color: #8B5E3C; font-size: 13px;">NCO — Công ty TNHH ADC · ĐBSCL</span>
            </p>
          </div>
        </div>
      `,
    }).catch(() => {
      // Confirmation email failure is non-critical, ignore
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[Contact API Error]", err);
    return NextResponse.json({ error: "Lỗi máy chủ. Vui lòng thử lại." }, { status: 500 });
  }
}
