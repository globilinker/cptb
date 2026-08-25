type JoinApplication = {
  id: string;
  created_at: string;
  full_name: string;
  application_type: string;
  preferred_language: string;
  application_details?: { pathway?: string };
};

type DatabaseWebhookPayload = {
  type: "INSERT" | "UPDATE" | "DELETE";
  table: string;
  schema: string;
  record: JoinApplication | null;
};

const pathwayLabels: Record<string, string> = {
  young_talent: "Young Talent",
  child: "Child Registration",
  coach: "Coach or Mentor",
  volunteer: "Volunteer",
  partner_sponsor: "Partner or Sponsor",
  participant: "Program Participant",
  partner: "Partner",
};

const escapeHtml = (value: string) => value
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#039;");

Deno.serve(async (request) => {
  if (request.method !== "POST") {
    return Response.json({ error: "Method not allowed" }, { status: 405 });
  }

  const expectedSecret = Deno.env.get("JOIN_WEBHOOK_SECRET");
  const suppliedSecret = request.headers.get("x-webhook-secret");
  if (!expectedSecret || suppliedSecret !== expectedSecret) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const resendApiKey = Deno.env.get("RESEND_API_KEY");
  const emailFrom = Deno.env.get("JOIN_EMAIL_FROM");
  const emailTo = Deno.env.get("JOIN_EMAIL_TO");
  if (!resendApiKey || !emailFrom || !emailTo) {
    return Response.json({ error: "Email secrets are not configured" }, { status: 500 });
  }

  const payload = await request.json() as DatabaseWebhookPayload;
  const application = payload.record;
  if (payload.type !== "INSERT" || payload.table !== "join_applications" || !application) {
    return Response.json({ ok: true, skipped: true });
  }

  const pathwayKey = application.application_details?.pathway ?? application.application_type;
  const pathway = pathwayLabels[pathwayKey] ?? pathwayKey;
  const applicantName = escapeHtml(application.full_name);
  const safePathway = escapeHtml(pathway);
  const dashboardUrl = "https://supabase.com/dashboard/project/bzalhifhyqonfjoyrooi/editor";

  const resendResponse = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${resendApiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: emailFrom,
      to: [emailTo],
      subject: `New CPTB application — ${pathway}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;color:#17211d">
          <div style="background:#092f22;padding:26px 30px;border-radius:18px 18px 0 0;color:white">
            <div style="font-size:12px;letter-spacing:2px;color:#f2c96d;font-weight:700">CPTB APPLICATIONS</div>
            <h1 style="font-size:24px;margin:10px 0 0">A new application is ready</h1>
          </div>
          <div style="border:1px solid #e5e7eb;border-top:0;padding:28px 30px;border-radius:0 0 18px 18px">
            <p style="margin:0 0 8px"><strong>Applicant:</strong> ${applicantName}</p>
            <p style="margin:0 0 22px"><strong>Pathway:</strong> ${safePathway}</p>
            <p style="font-size:14px;line-height:1.6;color:#64748b">For privacy, the complete application is available only inside the protected Supabase dashboard.</p>
            <a href="${dashboardUrl}" style="display:inline-block;margin-top:8px;background:#e14b43;color:white;text-decoration:none;padding:13px 20px;border-radius:10px;font-weight:700">Review application</a>
          </div>
        </div>
      `,
    }),
  });

  const result = await resendResponse.json();
  if (!resendResponse.ok) {
    console.error("Resend delivery failed", result);
    return Response.json({ error: "Email delivery failed" }, { status: 502 });
  }

  return Response.json({ ok: true, emailId: result.id });
});

