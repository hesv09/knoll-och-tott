"use server";

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  city: string;
  serviceType: string;
  budget: string;
  message: string;
  rotApplicable: boolean;
}

export interface FormResult {
  success: boolean;
  message: string;
}

export async function submitContactForm(
  formData: FormData
): Promise<FormResult> {
  const data: ContactFormData = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    phone: String(formData.get("phone") ?? "").trim(),
    city: String(formData.get("city") ?? "").trim(),
    serviceType: String(formData.get("serviceType") ?? "").trim(),
    budget: String(formData.get("budget") ?? "").trim(),
    message: String(formData.get("message") ?? "").trim(),
    rotApplicable: formData.get("rotApplicable") === "on",
  };

  // Validering
  if (!data.name || data.name.length < 2) {
    return { success: false, message: "Ange ditt namn." };
  }
  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return { success: false, message: "Ange en giltig e-postadress." };
  }
  if (!data.message || data.message.length < 10) {
    return {
      success: false,
      message: "Beskriv ditt projekt med minst 10 tecken.",
    };
  }

  // Logga till konsol (ersätt med Resend eller annan e-postleverantör)
  console.log("=== Ny offertförfrågan ===");
  console.log(JSON.stringify(data, null, 2));
  console.log("=========================");

  // TODO: Skicka e-post via Resend
  // import { Resend } from 'resend';
  // const resend = new Resend(process.env.RESEND_API_KEY);
  // await resend.emails.send({
  //   from: 'webb@knollochtott.se',
  //   to: 'info@knollochtott.se',
  //   subject: `Ny offertförfrågan från ${data.name}`,
  //   html: `<pre>${JSON.stringify(data, null, 2)}</pre>`,
  // });

  return {
    success: true,
    message: `Tack, ${data.name}! Vi återkommer inom 24 timmar på vardagar.`,
  };
}
