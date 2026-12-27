import { brandAssets } from "@/lib/charvex-source"

export interface AcknowledgementEmailParams {
  candidateName: string
  candidateEmail: string
  applicationId: string
  jobTitle: string
  submittedAt: string
}

export interface EmailSendResult {
  sent: boolean
  note: string
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

export function buildAcknowledgementHtml(params: AcknowledgementEmailParams): string {
  const safeName = escapeHtml(params.candidateName)
  const safeAppId = escapeHtml(params.applicationId)
  const safeRole = escapeHtml(params.jobTitle)
  const formattedDate = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(params.submittedAt))

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Application Received — ${safeAppId}</title>
  </head>
  <body style="margin:0;padding:0;background-color:#F6F5F1;font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#111318;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F6F5F1;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background-color:#FFFFFF;border:1px solid #E4E4DF;border-radius:16px;overflow:hidden;">
            <tr>
              <td style="padding:28px 32px;border-bottom:1px solid #E4E4DF;background-color:#111318;color:#FFFFFF;">
                <div style="font-size:12px;letter-spacing:0.14em;text-transform:uppercase;color:#93C5FD;font-weight:600;">Charvex Global LLP</div>
                <h1 style="margin:8px 0 0;font-size:22px;line-height:1.3;font-weight:700;color:#FFFFFF;">Application Received</h1>
              </td>
            </tr>
            <tr>
              <td style="padding:32px;">
                <p style="margin:0 0 16px;font-size:15px;line-height:1.6;color:#111318;">Dear ${safeName},</p>
                <p style="margin:0 0 20px;font-size:15px;line-height:1.6;color:#525866;">
                  Thank you for applying for the <strong style="color:#111318;">${safeRole}</strong> opportunity at Charvex Global LLP. We have successfully recorded your application and resume for review by our team.
                </p>
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F6F5F1;border:1px solid #E4E4DF;border-radius:12px;margin:0 0 24px;">
                  <tr>
                    <td style="padding:16px 20px;">
                      <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.12em;color:#717786;">Application ID</div>
                      <div style="font-size:18px;font-weight:700;color:#2563EB;margin-top:4px;font-family:monospace;">${safeAppId}</div>
                      <div style="font-size:12px;color:#525866;margin-top:8px;">Position: ${safeRole}</div>
                      <div style="font-size:12px;color:#525866;margin-top:4px;">Submitted: ${escapeHtml(formattedDate)}</div>
                    </td>
                  </tr>
                </table>
                <p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#525866;">
                  Please keep your Application ID for future reference. Our recruitment team will review your profile and reach out if your qualifications align with current requirements.
                </p>
                <p style="margin:0;font-size:14px;line-height:1.6;color:#525866;">
                  Warm regards,<br />
                  <strong style="color:#111318;">Recruitment Team — Charvex Global LLP</strong>
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding:20px 32px;background-color:#FAF9F6;border-top:1px solid #E4E4DF;font-size:12px;line-height:1.5;color:#717786;">
                <div>${escapeHtml(brandAssets.locationShort)}</div>
                <div style="margin-top:4px;">
                  Questions? Write to <a href="mailto:${escapeHtml(brandAssets.emails.hr)}" style="color:#2563EB;text-decoration:none;">${escapeHtml(brandAssets.emails.hr)}</a>
                </div>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`
}

export async function sendAcknowledgementEmail(
  params: AcknowledgementEmailParams
): Promise<EmailSendResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim()
  const fromAddress = process.env.CAREERS_FROM_EMAIL?.trim()

  if (!apiKey || !fromAddress) {
    return {
      sent: false,
      note: "Acknowledgement email delivery is pending email provider configuration (RESEND_API_KEY and CAREERS_FROM_EMAIL).",
    }
  }

  const textBody = [
    `Dear ${params.candidateName},`,
    "",
    `Thank you for applying for the ${params.jobTitle} position at Charvex Global LLP.`,
    `Your application has been recorded with Application ID: ${params.applicationId}.`,
    "",
    `For queries, contact ${brandAssets.emails.hr}.`,
    "",
    "Regards,",
    "Charvex Global LLP Recruitment Team",
  ].join("\n")

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [params.candidateEmail],
        subject: `Application Received — ${params.jobTitle} (${params.applicationId})`,
        html: buildAcknowledgementHtml(params),
        text: textBody,
      }),
    })

    if (!response.ok) {
      return {
        sent: false,
        note: "Your application was saved, but the acknowledgement email could not be delivered right now.",
      }
    }

    return {
      sent: true,
      note: `A confirmation email has been sent to ${params.candidateEmail}.`,
    }
  } catch {
    return {
      sent: false,
      note: "Your application was saved, but the acknowledgement email service could not be reached.",
    }
  }
}
