package com.kidai.auth.service;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private static final Logger log = LoggerFactory.getLogger(EmailService.class);

    private final JavaMailSender mailSender;

    @Value("${spring.mail.username}")
    private String fromEmail;

    @Value("${kidai.frontend-url}")
    private String frontendUrl;

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    @Async
    public void sendPasswordResetEmail(String to, String fullName, String token) {
        String resetUrl = frontendUrl + "/reset-password?token=" + token;
        sendHtmlEmail(to, "Reset your Kidai password", buildPasswordResetHtml(fullName, resetUrl));
    }

    @Async
    public void sendPasswordChangedConfirmation(String to, String fullName) {
        sendHtmlEmail(to, "Your Kidai password has been changed", buildPasswordChangedHtml(fullName));
    }

    private void sendHtmlEmail(String to, String subject, String htmlContent) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");
            helper.setFrom(fromEmail, "Kidai Platform");
            helper.setTo(to);
            helper.setSubject(subject);
            helper.setText(htmlContent, true);
            mailSender.send(message);
            log.info("Email sent to: {}", to);
        } catch (MessagingException e) {
            log.error("Failed to send email to {}: {}", to, e.getMessage());
        } catch (Exception e) {
            log.error("Unexpected error sending email to {}: {}", to, e.getMessage());
        }
    }

    private String buildPasswordResetHtml(String name, String url) {
        return """
                <!DOCTYPE html><html><head><meta charset="UTF-8"><title>Reset your password</title></head>
                <body style="margin:0;padding:0;background:#f8f7ff;font-family:'Segoe UI',Arial,sans-serif;">
                  <table width="100%%" cellpadding="0" cellspacing="0" style="background:#f8f7ff;padding:40px 20px;">
                    <tr><td align="center">
                      <table width="580" cellpadding="0" cellspacing="0" style="background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(107,70,193,0.08);">
                        <tr><td style="background:linear-gradient(135deg,#7c3aed,#9f67fa);padding:40px;text-align:center;">
                          <div style="font-size:28px;font-weight:700;color:#fff;">kidai</div>
                        </td></tr>
                        <tr><td style="padding:48px;">
                          <h1 style="margin:0 0 16px;font-size:24px;color:#1a1a2e;">Reset your password</h1>
                          <p style="margin:0 0 32px;font-size:16px;color:#64748b;line-height:1.6;">Hi %s, click below to reset your Kidai password.</p>
                          <div style="text-align:center;margin:0 0 32px;">
                            <a href="%s" style="display:inline-block;background:linear-gradient(135deg,#7c3aed,#9f67fa);color:#fff;text-decoration:none;font-size:16px;font-weight:600;padding:14px 40px;border-radius:10px;">Reset Password</a>
                          </div>
                        </td></tr>
                        <tr><td style="background:#f8f7ff;padding:24px;text-align:center;border-top:1px solid #e2e8f0;">
                          <p style="margin:0;font-size:13px;color:#94a3b8;">© 2024 Kidai Platform.</p>
                        </td></tr>
                      </table>
                    </td></tr>
                  </table>
                </body></html>
                """.formatted(name, url);
    }

    private String buildPasswordChangedHtml(String name) {
        return """
                <!DOCTYPE html><html><head><meta charset="UTF-8"><title>Password Changed</title></head>
                <body style="margin:0;padding:0;background:#f8f7ff;font-family:'Segoe UI',Arial,sans-serif;">
                  <table width="100%%" cellpadding="0" cellspacing="0" style="background:#f8f7ff;padding:40px 20px;">
                    <tr><td align="center">
                      <table width="580" cellpadding="0" cellspacing="0" style="background:#fff;border-radius:16px;overflow:hidden;">
                        <tr><td style="background:linear-gradient(135deg,#7c3aed,#9f67fa);padding:40px;text-align:center;">
                          <div style="font-size:28px;font-weight:700;color:#fff;">kidai</div>
                        </td></tr>
                        <tr><td style="padding:48px;">
                          <h1 style="margin:0 0 16px;font-size:24px;color:#1a1a2e;">Password changed successfully</h1>
                          <p style="margin:0 0 24px;font-size:16px;color:#64748b;line-height:1.6;">Hi %s, your Kidai password has been updated.</p>
                          <div style="background:#f0fdf4;border:1px solid #86efac;border-radius:10px;padding:16px 20px;">
                            <p style="margin:0;font-size:14px;color:#166534;">✓ If you made this change, no further action is needed.</p>
                          </div>
                        </td></tr>
                      </table>
                    </td></tr>
                  </table>
                </body></html>
                """.formatted(name);
    }
}