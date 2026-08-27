import type { VercelRequest, VercelResponse } from '@vercel/node'
import { Resend } from 'resend'

function escapeHtml(str: unknown): string {
  if (typeof str !== 'string') return ''
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Only accept POST requests
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ success: false, error: 'Method Not Allowed' })
  }

  try {
    let body = req.body
    if (typeof body === 'string') {
      try {
        body = JSON.parse(body)
      } catch {
        return res.status(400).json({ success: false, error: 'Invalid JSON body' })
      }
    }

    if (!body || typeof body !== 'object') {
      return res.status(400).json({ success: false, error: 'Missing request body' })
    }

    const {
      name = 'Layana',
      mood = 'Not specified',
      invitationResponse = 'yes',
      restaurant = 'Not specified',
      restaurantLocation = '',
      date = 'Not specified',
      time = 'Not specified',
      timestamp = new Date().toISOString(),
      websiteUrl = '',
    } = body

    const isYes = String(invitationResponse).toLowerCase() === 'yes'

    // Escape and sanitize all inputs before embedding in HTML
    const safeName = escapeHtml(String(name).slice(0, 100))
    const safeMood = escapeHtml(String(mood).slice(0, 100))
    const safeResponse = isYes ? 'YES, LET&#039;S GO 💗' : 'NO 🙃'
    const safeRestaurant = escapeHtml(String(restaurant).slice(0, 150))
    const safeLocation = escapeHtml(String(restaurantLocation).slice(0, 150))
    const safeDate = escapeHtml(String(date).slice(0, 100))
    const safeTime = escapeHtml(String(time).slice(0, 100))
    const safeTimestamp = escapeHtml(String(timestamp).slice(0, 120))
    const safeUrl = escapeHtml(String(websiteUrl).slice(0, 200))

    const apiKey = process.env.RESEND_API_KEY
    if (!apiKey) {
      console.warn('RESEND_API_KEY is not configured on the server.')
      // Graceful response so local dev or unconfigured test does not crash
      return res.status(200).json({
        success: true,
        simulated: true,
        message: 'RESEND_API_KEY not configured. Plan captured successfully.',
      })
    }

    const resend = new Resend(apiKey)
    const fromAddress = process.env.RESEND_FROM_EMAIL || 'Date Outing <onboarding@resend.dev>'
    const toAddress = 'kanholiadithya@gmail.com'
    const subject = isYes
      ? "💗 Layana's Date-outing Response"
      : "Layana's Date-outing Response (Not Confirmed)"

    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin: 0; padding: 24px 16px; background-color: #fbf9f7; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1b1c1b;">
  <div style="max-width: 520px; margin: 0 auto; background: #ffffff; border-radius: 24px; overflow: hidden; border: 1px solid #fed6d9; box-shadow: 0 10px 30px rgba(130, 81, 82, 0.08);">
    
    <!-- Header Banner -->
    <div style="background: linear-gradient(135deg, #825152 0%, #a2696a 100%); padding: 32px 24px; text-align: center; color: #ffffff;">
      <span style="display: inline-block; background: rgba(254, 214, 217, 0.25); border: 1px solid rgba(254, 214, 217, 0.4); border-radius: 99px; padding: 4px 14px; font-size: 11px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 12px;">
        💗 INVITATION RESPONSE
      </span>
      <h1 style="margin: 0; font-size: 26px; font-weight: 700; font-family: Georgia, serif; font-style: italic;">
        Layana's Date Outing
      </h1>
      <p style="margin: 6px 0 0; font-size: 14px; opacity: 0.9;">
        ${isYes ? 'A dinner plan has been confirmed!' : 'Response status updated.'}
      </p>
    </div>

    <!-- Main Content -->
    <div style="padding: 28px 24px;">
      <div style="background: #fff5f6; border: 1px solid #fed6d9; border-radius: 18px; padding: 20px; margin-bottom: 20px;">
        
        <div style="display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid rgba(221, 160, 161, 0.3); padding-bottom: 14px; margin-bottom: 14px;">
          <span style="font-size: 12px; font-weight: 600; text-transform: uppercase; color: #5e5c74; letter-spacing: 0.05em;">Status</span>
          <span style="background: #fed6d9; color: #623638; font-weight: 700; font-size: 12px; padding: 4px 12px; border-radius: 99px;">
            ${isYes ? 'PLAN CONFIRMED ✨' : 'NOT CONFIRMED 🙃'}
          </span>
        </div>

        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 8px 0; color: #5e5c74; font-weight: 500; width: 35%;">Name</td>
            <td style="padding: 8px 0; color: #1b1c1b; font-weight: 700;">${safeName}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #5e5c74; font-weight: 500;">Mood</td>
            <td style="padding: 8px 0; color: #1b1c1b; font-weight: 600;">${safeMood}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #5e5c74; font-weight: 500;">Response</td>
            <td style="padding: 8px 0; color: #825152; font-weight: 700;">${safeResponse}</td>
          </tr>
          ${isYes ? `
          <tr>
            <td style="padding: 8px 0; color: #5e5c74; font-weight: 500;">Restaurant</td>
            <td style="padding: 8px 0; color: #1b1c1b; font-weight: 700;">
              ${safeRestaurant}
              ${safeLocation ? `<div style="font-size: 12px; color: #755759; font-weight: normal; margin-top: 2px;">📍 ${safeLocation}</div>` : ''}
            </td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #5e5c74; font-weight: 500;">Date</td>
            <td style="padding: 8px 0; color: #1b1c1b; font-weight: 700;">${safeDate}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #5e5c74; font-weight: 500;">Time</td>
            <td style="padding: 8px 0; color: #1b1c1b; font-weight: 700;">${safeTime}</td>
          </tr>
          ` : ''}
          <tr>
            <td style="padding: 8px 0; color: #5e5c74; font-weight: 500;">Submitted</td>
            <td style="padding: 8px 0; color: #5c5c5c; font-size: 13px;">${safeTimestamp}</td>
          </tr>
          ${safeUrl ? `
          <tr>
            <td style="padding: 8px 0; color: #5e5c74; font-weight: 500;">Website</td>
            <td style="padding: 8px 0; color: #825152; font-size: 12px;"><a href="${safeUrl}" style="color: #825152; text-decoration: underline;">${safeUrl}</a></td>
          </tr>
          ` : ''}
        </table>
      </div>

      <div style="text-align: center; margin-top: 16px;">
        <p style="margin: 0; font-size: 13px; color: #5e5c74; font-style: italic;">
          "Good food. Good company. Good evening." 🌆
        </p>
      </div>
    </div>

    <!-- Footer -->
    <div style="background: #fbf9f7; padding: 16px 24px; text-align: center; border-top: 1px solid #efedec; font-size: 12px; color: #8a8a8a;">
      The Layana Experience · Date Outing Invitation
    </div>
  </div>
</body>
</html>
    `.trim()

    const { data, error } = await resend.emails.send({
      from: fromAddress,
      to: toAddress,
      subject,
      html: htmlContent,
    })

    if (error) {
      console.error('Resend API returned error:', error.name, error.message)
      return res.status(500).json({
        success: false,
        error: 'Failed to send notification email',
      })
    }

    return res.status(200).json({
      success: true,
      id: data?.id,
    })
  } catch (err: any) {
    console.error('Unhandled error in /api/send-response:', err?.message || err)
    return res.status(500).json({
      success: false,
      error: 'Internal server error',
    })
  }
}
