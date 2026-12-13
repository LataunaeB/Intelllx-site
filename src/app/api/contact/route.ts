
import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character] ?? character;
  });
}

function cleanText(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: NextRequest) {
  try {
    // Limit request size.
    const rawBody = await request.text();

    if (new TextEncoder().encode(rawBody).length > 16000) {
      return NextResponse.json(
        { error: "Your submission is too large." },
        { status: 413 }
      );
    }

    let body: unknown;

    try {
      body = JSON.parse(rawBody);
    } catch {
      return NextResponse.json(
        { error: "Invalid request format." },
        { status: 400 }
      );
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { error: "Invalid submission." },
        { status: 400 }
      );
    }

    const data = body as Record<string, unknown>;

    const name = cleanText(data.name);
    const email = cleanText(data.email);
    const phone = cleanText(data.phone);
    const message = cleanText(data.message);
    const website = cleanText(data.website);

    // Honeypot field for basic automated spam protection.
    if (website) {
      return NextResponse.json({ success: true });
    }

    // Validate required fields.
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Please complete all required fields." },
        { status: 400 }
      );
    }

    // Validate field lengths.
    if (
      name.length > 100 ||
      email.length > 254 ||
      phone.length > 40 ||
      message.length > 3000
    ) {
      return NextResponse.json(
        { error: "One or more fields exceed the allowed length." },
        { status: 400 }
      );
    }

    // Validate email address.
    const emailPattern = /^[^\s@<>(),;:"\\]+@[^\s@<>(),;:"\\]+\.[^\s@<>(),;:"\\]+$/;

    if (!emailPattern.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // Prevent email header injection.
    if (/[\r\n]/.test(name) || /[\r\n]/.test(email)) {
      return NextResponse.json(
        { error: "Invalid contact information." },
        { status: 400 }
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY?.trim();

    const resendFrom =
      process.env.RESEND_FROM?.trim() ||
      process.env.EMAIL_FROM?.trim() ||
      "hello@send.intelllx.com";

    const resendTo =
      process.env.RESEND_TO?.trim() ||
      process.env.EMAIL_TO?.trim() ||
      "hello@intelllx.com";

    if (!resendApiKey) {
      console.error("[INTELLLX Contact] Email configuration missing.");

      return NextResponse.json(
        { error: "Contact service is temporarily unavailable. Please email hello@intelllx.com." },
        { status: 503 }
      );
    }

    const resend = new Resend(resendApiKey);

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br>");

    // Deliver a branded inquiry notification.
    const { data: emailResult, error: emailError } =
      await resend.emails.send({
      from: resendFrom,
      to: resendTo,
      replyTo: email,
      subject: `INTELLLX | New Project Inquiry from ${name}`,

      html: `
        <div style="background:#eef1f5;padding:30px 12px;font-family:Arial,sans-serif;">
          <div style="max-width:620px;margin:auto;background:#ffffff;border-radius:12px;overflow:hidden;">

            <div style="background:#06090f;padding:32px;color:#ffffff;">
              <div style="font-size:24px;letter-spacing:6px;">
                INTELLLX<span style="color:#c478db;">.</span>
              </div>
              <p style="color:#78dce8;font-size:11px;letter-spacing:2px;margin-bottom:0;">
                DESIGN. INTELLIGENCE. INNOVATION.
              </p>
            </div>

            <div style="height:3px;background:linear-gradient(90deg,#62c9dc,#b66bd4);"></div>

            <div style="padding:32px;color:#18212c;">
              <h2 style="margin-top:0;">New Project Inquiry</h2>

              <p>A prospective client has contacted INTELLLX through the website.</p>

              <hr style="border:0;border-top:1px solid #e2e8f0;margin:24px 0;">

              <p><strong>Name:</strong> ${safeName}</p>
              <p><strong>Email:</strong> ${safeEmail}</p>
              ${phone ? `<p><strong>Phone:</strong> ${safePhone}</p>` : ""}

              <h3 style="margin-top:28px;">Project Details</h3>

              <div style="background:#f4f6f9;padding:20px;border-radius:8px;line-height:1.7;overflow-wrap:anywhere;">
                ${safeMessage}
              </div>

              <p style="font-size:13px;color:#64748b;margin-top:28px;">
                Reply directly to this email to respond to the prospective client.
              </p>
            </div>

            <div style="background:#06090f;padding:24px;text-align:center;color:#b5c7d1;font-size:10px;letter-spacing:1px;">
              DESIGNED WITH PURPOSE. ENGINEERED FOR POSSIBILITY.
              <p>&copy; ${new Date().getFullYear()} INTELLLX</p>
            </div>

          </div>
        </div>
      `,

      text: [
        "INTELLLX — New Project Inquiry",
        "",
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone || "Not provided"}`,
        "",
        "Project Details:",
        message,
        "",
        "Submitted through the INTELLLX website.",
      ].join("\n"),
    });

    if (emailError || !emailResult?.id) {
      console.error(
        "[INTELLLX Contact] Resend delivery failed:",
        emailError?.message || emailError?.name || "Missing email ID"
      );

      return NextResponse.json(
        { error: "Unable to send your message. Please try again or email hello@intelllx.com." },
        { status: 502 }
      );
    }

    console.log("[INTELLLX Contact] Email accepted:", emailResult.id);

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error(
      "[INTELLLX Contact] Submission failed:",
      error instanceof Error ? error.name : "Unknown error"
    );

    return NextResponse.json(
      {
        error: "Unable to send your message. Please try again or email hello@intelllx.com.",
      },
      { status: 500 }
    );
  }
}
