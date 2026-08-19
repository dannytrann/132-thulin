"use server";

export type ShowingRequestResult = { ok: boolean };

// Standalone extraction: not wired to Danny's CRM (kvCORE) on purpose — this
// repo is a single public listing site, kept separate from the private
// business codebase. Submissions land in the deployment's server logs only.
// Wire up email notifications (e.g. Resend) here before relying on this form
// to actually reach Danny.
export async function requestShowing(formData: FormData): Promise<ShowingRequestResult> {
  const name = String(formData.get("name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const message = String(formData.get("message") ?? "").trim();

  if (!name || (!phone && !email)) return { ok: false };

  console.log("[132-thulin] showing request:", { name, phone, email, message });

  return { ok: true };
}
