/**
 * JOTHI EXPORTS — Site & Contact Endpoint Configuration
 * --------------------------------------------------------------------------
 * Update `contactEndpoint` when deploying with a custom backend (Formspree,
 * Web3Forms, Supabase Edge Function, or FormSubmit).
 *
 * Default configuration uses FormSubmit AJAX API directed to
 * jothiexports2026@gmail.com. Note: FormSubmit sends a one-time activation
 * email to jothiexports2026@gmail.com on the very first form submission.
 */
window.JOTHI_CONFIG = {
  companyName: "JOTHI EXPORTS",
  email: "jothiexports2026@gmail.com",
  phones: ["+91 76390 99529", "+91 88386 09295"],
  whatsappNumber: "917639099529",
  // Live email-forwarding AJAX endpoint (returns real JSON { success, message }).
  // Replace with your Web3Forms / Formspree / Supabase endpoint if preferred.
  contactEndpoint: "https://formsubmit.co/ajax/jothiexports2026@gmail.com"
};

