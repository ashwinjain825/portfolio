/**
 * Google Apps Script — Serverless Contact Form Mailer for Ashwin Jain Portfolio
 *
 * Sends two dark Minecraft-themed HTML emails on every valid submission:
 *   1. Notification email to OWNER_EMAIL with full form details (Reply-To: sender).
 *   2. Auto-reply confirmation email to the sender.
 *
 * Deployment steps:
 *   1. Go to https://script.google.com -> New project -> paste this file as Code.gs.
 *   2. Click Deploy -> New deployment -> Select type: Web app.
 *      - Execute as: Me
 *      - Who has access: Anyone
 *   3. Authorize Gmail/Mail permissions when prompted, then copy the Web App URL.
 *   4. Add to .env.local in your portfolio repo:
 *        NEXT_PUBLIC_CONTACT_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_ID/exec
 *   5. Run `npm run build` and `npx -y firebase-tools@latest deploy --only hosting`.
 */

const OWNER_EMAIL = "ashwinjain825@gmail.com";
const OWNER_NAME = "Ashwin Jain";
const PORTFOLIO_URL = "https://ashwin-jain.web.app";
const GITHUB_URL = "https://github.com/ashwinjain825";
const LINKEDIN_URL = "https://www.linkedin.com/in/ashwinjain825/";

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatMessageHtml(str) {
  return escapeHtml(str).replace(/\r?\n/g, "<br>");
}

function buildOwnerEmailHtml(data) {
  const safeName = escapeHtml(data.name);
  const safeEmail = escapeHtml(data.email);
  const safeSubject = escapeHtml(data.subject);
  const safeMessage = formatMessageHtml(data.message);
  const timestamp = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>New Portfolio Message</title>
</head>
<body style="margin:0;padding:0;background-color:#090b0a;color:#f5f7f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#090b0a;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;background-color:#111613;border:1px solid #3c4d41;border-radius:6px;overflow:hidden;">
          <tr>
            <td style="height:4px;background:linear-gradient(90deg,#55c96b,#a3e635,#a78bfa);"></td>
          </tr>
          <tr>
            <td style="padding:28px 28px 20px 28px;border-bottom:1px solid #28332b;">
              <div style="display:inline-block;padding:4px 10px;background-color:#1b1528;border:1px solid #a78bfa;border-radius:3px;font-family:'Courier New',monospace;font-size:11px;letter-spacing:1.2px;text-transform:uppercase;color:#a78bfa;margin-bottom:12px;">
                END PORTAL // NEW TRANSMISSION
              </div>
              <h1 style="margin:0;font-size:22px;line-height:1.25;color:#f5f7f5;font-weight:700;">
                New Contact Message Received
              </h1>
              <p style="margin:6px 0 0 0;font-size:13px;color:#a1aaa3;font-family:'Courier New',monospace;">
                Received ${escapeHtml(timestamp)} IST
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:24px 28px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#171e19;border:1px solid #28332b;border-radius:4px;">
                <tr>
                  <td style="padding:14px 16px;border-bottom:1px solid #28332b;">
                    <div style="font-family:'Courier New',monospace;font-size:11px;color:#55c96b;letter-spacing:1px;text-transform:uppercase;margin-bottom:4px;">SENDER</div>
                    <div style="font-size:15px;color:#f5f7f5;font-weight:600;">${safeName}</div>
                  </td>
                </tr>
                <tr>
                  <td style="padding:14px 16px;border-bottom:1px solid #28332b;">
                    <div style="font-family:'Courier New',monospace;font-size:11px;color:#55c96b;letter-spacing:1px;text-transform:uppercase;margin-bottom:4px;">EMAIL ADDRESS</div>
                    <div style="font-size:14px;color:#a3e635;font-family:'Courier New',monospace;">
                      <a href="mailto:${safeEmail}" style="color:#a3e635;text-decoration:none;">${safeEmail}</a>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style="padding:14px 16px;">
                    <div style="font-family:'Courier New',monospace;font-size:11px;color:#55c96b;letter-spacing:1px;text-transform:uppercase;margin-bottom:4px;">SUBJECT</div>
                    <div style="font-size:15px;color:#f5f7f5;font-weight:600;">${safeSubject}</div>
                  </td>
                </tr>
              </table>

              <div style="margin-top:18px;padding:18px;background-color:#090b0a;border:1px solid #28332b;border-left:3px solid #55c96b;border-radius:4px;">
                <div style="font-family:'Courier New',monospace;font-size:11px;color:#a1aaa3;letter-spacing:1px;text-transform:uppercase;margin-bottom:8px;">MESSAGE PAYLOAD</div>
                <div style="font-size:14px;line-height:1.65;color:#f5f7f5;">
                  ${safeMessage}
                </div>
              </div>

              <div style="margin-top:22px;">
                <a href="mailto:${safeEmail}?subject=${encodeURIComponent("Re: " + data.subject)}" style="display:inline-block;padding:11px 18px;background-color:#55c96b;color:#071209;font-size:14px;font-weight:700;text-decoration:none;border-radius:4px;">
                  Reply to ${safeName}
                </a>
              </div>
            </td>
          </tr>
          <tr>
            <td style="padding:16px 28px;background-color:#090b0a;border-top:1px solid #28332b;font-family:'Courier New',monospace;font-size:11px;color:#768179;">
              Sent via Ashwin Jain Portfolio · <a href="${PORTFOLIO_URL}" style="color:#55c96b;text-decoration:none;">${PORTFOLIO_URL}</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function buildSenderAutoReplyHtml(data) {
  const safeName = escapeHtml(data.name);
  const safeSubject = escapeHtml(data.subject);
  const safeMessage = formatMessageHtml(data.message);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Thanks for reaching out — Ashwin Jain</title>
</head>
<body style="margin:0;padding:0;background-color:#090b0a;color:#f5f7f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#090b0a;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;background-color:#111613;border:1px solid #3c4d41;border-radius:6px;overflow:hidden;">
          <tr>
            <td style="height:4px;background:linear-gradient(90deg,#55c96b,#a3e635,#38bdf8);"></td>
          </tr>
          <tr>
            <td style="padding:28px 28px 20px 28px;border-bottom:1px solid #28332b;">
              <div style="display:inline-block;padding:4px 10px;background-color:#112316;border:1px solid #55c96b;border-radius:3px;font-family:'Courier New',monospace;font-size:11px;letter-spacing:1.2px;text-transform:uppercase;color:#a3e635;margin-bottom:12px;">
                ADVANCEMENT MADE // TRANSMISSION RECEIVED
              </div>
              <h1 style="margin:0;font-size:22px;line-height:1.25;color:#f5f7f5;font-weight:700;">
                Thanks for reaching out, ${safeName}!
              </h1>
            </td>
          </tr>
          <tr>
            <td style="padding:24px 28px;">
              <p style="margin:0 0 14px 0;font-size:15px;line-height:1.65;color:#f5f7f5;">
                Hi ${safeName},
              </p>
              <p style="margin:0 0 16px 0;font-size:15px;line-height:1.65;color:#a1aaa3;">
                Thank you for reaching out through my portfolio. I have received your message regarding <strong style="color:#f5f7f5;">"${safeSubject}"</strong> and <strong style="color:#a3e635;">I will contact you soon</strong>.
              </p>

              <div style="margin:20px 0;padding:16px 18px;background-color:#171e19;border:1px solid #28332b;border-left:3px solid #a78bfa;border-radius:4px;">
                <div style="font-family:'Courier New',monospace;font-size:11px;color:#a78bfa;letter-spacing:1px;text-transform:uppercase;margin-bottom:8px;">COPY OF YOUR MESSAGE</div>
                <div style="font-size:13px;line-height:1.6;color:#a1aaa3;">
                  ${safeMessage}
                </div>
              </div>

              <p style="margin:18px 0 8px 0;font-size:14px;color:#f5f7f5;font-weight:600;">
                ${OWNER_NAME}
              </p>
              <p style="margin:0 0 18px 0;font-size:13px;color:#a1aaa3;">
                B.Tech AI &amp; Data Science · IIITDM Kurnool
              </p>

              <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td style="padding-right:10px;">
                    <a href="${PORTFOLIO_URL}" style="display:inline-block;padding:9px 14px;background-color:#55c96b;color:#071209;font-size:13px;font-weight:700;text-decoration:none;border-radius:4px;">
                      Visit Portfolio
                    </a>
                  </td>
                  <td style="padding-right:10px;">
                    <a href="${GITHUB_URL}" style="display:inline-block;padding:9px 14px;background-color:#171e19;border:1px solid #3c4d41;color:#f5f7f5;font-size:13px;font-weight:600;text-decoration:none;border-radius:4px;">
                      GitHub
                    </a>
                  </td>
                  <td>
                    <a href="${LINKEDIN_URL}" style="display:inline-block;padding:9px 14px;background-color:#171e19;border:1px solid #3c4d41;color:#f5f7f5;font-size:13px;font-weight:600;text-decoration:none;border-radius:4px;">
                      LinkedIn
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:16px 28px;background-color:#090b0a;border-top:1px solid #28332b;font-family:'Courier New',monospace;font-size:11px;color:#768179;">
              Automated confirmation from <a href="${PORTFOLIO_URL}" style="color:#55c96b;text-decoration:none;">ashwin-jain.web.app</a> · Reply directly to reach ${OWNER_EMAIL}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    const data = JSON.parse(raw);

    if (data.website) {
      return jsonResponse({ ok: true });
    }

    const name = String(data.name || "").trim();
    const email = String(data.email || "").trim();
    const subject = String(data.subject || "").trim();
    const message = String(data.message || "").trim();

    if (
      name.length < 2 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      subject.length < 2 ||
      message.length < 10
    ) {
      return jsonResponse({ ok: false, error: "Invalid contact payload." });
    }

    // 1. Send notification email to Ashwin with form details
    MailApp.sendEmail({
      to: OWNER_EMAIL,
      replyTo: email,
      name: OWNER_NAME + " Portfolio",
      subject: "[Portfolio] " + subject + " — from " + name,
      htmlBody: buildOwnerEmailHtml({ name, email, subject, message }),
      body:
        "New message from " +
        name +
        " (" +
        email +
        ")\nSubject: " +
        subject +
        "\n\n" +
        message,
    });

    // 2. Send themed HTML confirmation auto-reply to the form filler
    MailApp.sendEmail({
      to: email,
      replyTo: OWNER_EMAIL,
      name: OWNER_NAME,
      subject: "Thanks for reaching out — I'll contact you soon",
      htmlBody: buildSenderAutoReplyHtml({ name, email, subject, message }),
      body:
        "Hi " +
        name +
        ",\n\nThanks for reaching out! I received your message regarding \"" +
        subject +
        "\" and I will contact you soon.\n\n— " +
        OWNER_NAME +
        "\n" +
        PORTFOLIO_URL,
    });

    return jsonResponse({ ok: true });
  } catch (err) {
    return jsonResponse({
      ok: false,
      error: err && err.message ? err.message : "Failed to send email.",
    });
  }
}

function doGet() {
  return jsonResponse({
    ok: true,
    service: "Ashwin Jain Portfolio Contact Mailer",
  });
}

/**
 * Optional: Run this once inside the Apps Script editor to verify permissions and preview both HTML emails.
 */
function testTemplates() {
  const sample = {
    name: "Test Visitor",
    email: OWNER_EMAIL,
    subject: "Testing Minecraft HTML Emails",
    message: "Checking both the owner notification and the themed auto-reply template.",
  };

  MailApp.sendEmail({
    to: OWNER_EMAIL,
    name: OWNER_NAME + " Portfolio",
    subject: "[Test Owner Notification] " + sample.subject,
    htmlBody: buildOwnerEmailHtml(sample),
  });

  MailApp.sendEmail({
    to: OWNER_EMAIL,
    name: OWNER_NAME,
    subject: "[Test Auto-Reply] Thanks for reaching out — I'll contact you soon",
    htmlBody: buildSenderAutoReplyHtml(sample),
  });
}
