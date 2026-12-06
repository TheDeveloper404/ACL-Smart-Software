import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { clientIp } from '@/lib/client-ip';
import { ContactInputError, readContactJson, validateContactInput } from '@/lib/contact-validation';
import { notifySlack } from '@/lib/slack-alert';

const resend = new Resend(process.env.RESEND_API_KEY);

// Simple in-memory rate limit: max 3 requests per hour per IP
const rateMap = new Map<string, { count: number; reset: number }>();
const LIMIT = 3;
const WINDOW_MS = 60 * 60 * 1000;

function checkRate(ip: string): boolean {
  const now = Date.now();
  const entry = rateMap.get(ip);
  if (!entry || now > entry.reset) {
    rateMap.set(ip, { count: 1, reset: now + WINDOW_MS });
    return true;
  }
  if (entry.count >= LIMIT) return false;
  entry.count++;
  return true;
}


/** Escapare pentru context HTML text ȘI atribut (dublă/simplă ghilimea incluse). */
function esc(s: string): string {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function emailTemplate(raw: {
  name: string;
  email: string;
  company?: string;
  budget?: string;
  interest?: string;
  message: string;
}) {
  // Tot ce vine de la client e escape-uit înainte de interpolare. `email` intră și în
  // atribut `href="mailto:..."` → suplimentar encodeURIComponent.
  const name = esc(raw.name);
  const email = esc(raw.email);
  const emailHref = encodeURIComponent(raw.email);
  const company = raw.company ? esc(raw.company) : '';
  const budget = raw.budget ? esc(raw.budget) : '';
  const interest = raw.interest ? esc(raw.interest) : '';
  const message = esc(raw.message);
  return `<!DOCTYPE html>
<html lang="ro">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Mesaj nou — ACL Smart Software</title>
</head>
<body style="margin:0;padding:0;background:#f4f4f4;font-family:'Segoe UI',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f4;padding:40px 0;">
    <tr>
      <td align="center">
        <table width="560" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,0.08);">

          <!-- Header -->
          <tr>
            <td style="background:#0d0d0d;padding:28px 40px;text-align:left;">
              <span style="font-family:'Courier New',monospace;font-size:22px;font-weight:700;color:#aaff44;letter-spacing:-0.04em;">&gt;_</span>
              <span style="font-size:16px;font-weight:600;color:#ffffff;margin-left:10px;letter-spacing:-0.02em;">ACL Smart Software</span>
            </td>
          </tr>

          <!-- Title -->
          <tr>
            <td style="padding:36px 40px 8px;">
              <p style="margin:0;font-size:11px;font-family:'Courier New',monospace;letter-spacing:0.08em;text-transform:uppercase;color:#999;">Mesaj nou prin formularul de contact</p>
              <h1 style="margin:10px 0 0;font-size:24px;font-weight:700;color:#0d0d0d;letter-spacing:-0.02em;">${name}</h1>
            </td>
          </tr>

          <!-- Divider -->
          <tr><td style="padding:0 40px;"><hr style="border:none;border-top:1px solid #eee;margin:20px 0;" /></td></tr>

          <!-- Details -->
          <tr>
            <td style="padding:0 40px;">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding:8px 0;width:110px;font-size:12px;font-family:'Courier New',monospace;text-transform:uppercase;letter-spacing:0.06em;color:#999;vertical-align:top;">Email</td>
                  <td style="padding:8px 0;font-size:15px;color:#0d0d0d;">
                    <a href="mailto:${emailHref}" style="color:#0d0d0d;text-decoration:none;font-weight:600;">${email}</a>
                  </td>
                </tr>
                ${company ? `
                <tr>
                  <td style="padding:8px 0;font-size:12px;font-family:'Courier New',monospace;text-transform:uppercase;letter-spacing:0.06em;color:#999;vertical-align:top;">Companie</td>
                  <td style="padding:8px 0;font-size:15px;color:#0d0d0d;">${company}</td>
                </tr>` : ''}
                ${interest ? `
                <tr>
                  <td style="padding:8px 0;font-size:12px;font-family:'Courier New',monospace;text-transform:uppercase;letter-spacing:0.06em;color:#999;vertical-align:top;">Pachet</td>
                  <td style="padding:8px 0;font-size:15px;color:#0d0d0d;">${interest}</td>
                </tr>` : ''}
                ${budget ? `
                <tr>
                  <td style="padding:8px 0;font-size:12px;font-family:'Courier New',monospace;text-transform:uppercase;letter-spacing:0.06em;color:#999;vertical-align:top;">Buget</td>
                  <td style="padding:8px 0;">
                    <span style="display:inline-block;background:#f0fff4;color:#1a7a3a;font-size:13px;font-weight:600;padding:4px 12px;border-radius:999px;">${budget}</span>
                  </td>
                </tr>` : ''}
              </table>
            </td>
          </tr>

          <!-- Divider -->
          <tr><td style="padding:0 40px;"><hr style="border:none;border-top:1px solid #eee;margin:20px 0;" /></td></tr>

          <!-- Message -->
          <tr>
            <td style="padding:0 40px 36px;">
              <p style="margin:0 0 10px;font-size:12px;font-family:'Courier New',monospace;text-transform:uppercase;letter-spacing:0.06em;color:#999;">Mesaj</p>
              <div style="background:#f8f8f8;border-left:3px solid #aaff44;border-radius:0 8px 8px 0;padding:18px 20px;">
                <p style="margin:0;font-size:15px;line-height:1.7;color:#333;white-space:pre-wrap;">${message}</p>
              </div>
            </td>
          </tr>

          <!-- CTA -->
          <tr>
            <td style="padding:0 40px 36px;">
              <a href="mailto:${emailHref}?subject=Re:%20Proiect%20ACL%20Smart%20Software"
                 style="display:inline-block;background:#0d0d0d;color:#aaff44;font-size:14px;font-weight:600;padding:12px 24px;border-radius:8px;text-decoration:none;letter-spacing:-0.01em;">
                Răspunde → ${email}
              </a>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#f8f8f8;padding:20px 40px;border-top:1px solid #eee;">
              <p style="margin:0;font-size:12px;color:#999;line-height:1.6;">
                ACL Smart Software SRL · office@acl-smartsoftware.ro<br/>
                Str. Horea 2, Petroșani · CUI 51219715
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export async function POST(request: Request) {
  try {
    const ip = clientIp(request);

    if (!checkRate(ip)) {
      return NextResponse.json({ error: 'Prea multe cereri. Încearcă din nou în câteva minute.' }, { status: 429 });
    }

    const input = validateContactInput(await readContactJson(request));
    if (!input) return NextResponse.json({ error: 'Date invalide.' }, { status: 400 });
    if (input.kind === 'honeypot') return NextResponse.json({ ok: true });
    const { name, email, company, budget, interest, message } = input.value;

    // Câmpurile care ajung în header-ul `subject` — fără newline (anti header-injection).
    const oneLine = (v: unknown) => (typeof v === 'string' ? v.replace(/[\r\n]+/g, ' ').trim() : '');
    const subjName = oneLine(name);
    const subjCompany = oneLine(company);
    const subjBudget = oneLine(budget);

    const { data, error } = await resend.emails.send({
      from: 'ACL Smart Software <office@acl-smartsoftware.ro>',
      to: 'office@acl-smartsoftware.ro',
      replyTo: email,
      subject: `[Contact] ${subjName}${subjCompany ? ` — ${subjCompany}` : ''}${subjBudget ? ` · ${subjBudget}` : ''}`,
      html: emailTemplate({ name, email, company, budget, interest, message }),
    });

    // Resend nu aruncă la eroare — o întoarce în `error`. Fără verificarea asta,
    // un mesaj respins (ex. destinatar pe suppression list) trecea drept trimis.
    if (error) {
      // Doar numele erorii: mesajul Resend poate conține adresa vizitatorului (replyTo).
      console.error('Resend send failed:', error.name);
      await notifySlack('contact-failed', `formularul de contact nu a putut trimite emailul (Resend: ${error.name})`);
      return NextResponse.json({ error: 'Mesajul nu a putut fi trimis.' }, { status: 502 });
    }

    console.log('Contact email sent:', data?.id);

    return NextResponse.json({ ok: true });
  } catch (err) {
    if (err instanceof ContactInputError) {
      return NextResponse.json({ error: err.status === 413 ? 'Mesaj prea mare.' : 'Date invalide.' }, { status: err.status });
    }
    console.error('Resend error:', err instanceof Error ? err.name : 'UNKNOWN');
    await notifySlack('contact-error', `formularul de contact a dat eroare de server (${err instanceof Error ? err.name : 'UNKNOWN'})`);
    return NextResponse.json({ error: 'Eroare server.' }, { status: 500 });
  }
}
