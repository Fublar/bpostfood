# Bpost Food Cloudflare
1. Create a D1 database named bpost-food. Run schema.sql in its SQL console.
2. Create a Worker named bpost-food with the Hello World starter. In Edit code, replace worker.js with this repository's cloudflare/worker.js. Deploy.
3. In Bindings, add D1 database with variable name DB, selecting bpost-food. Deploy changes if required.
4. In Settings > Variables and Secrets add secrets ADMIN_PIN (new 6–10 digits), WERO_PHONE, BANK_IBAN, BANK_NAME. Never commit values to GitHub. Wero and transfer only enabled if configured; cash always available. Note that payment details are returned to anyone submitting an order selecting the corresponding method.
5. Test the workers.dev address from at least two phones, normal browsing. Check order, payment instructions, admin login, paid status, delete unpaid order, favorites, weekly reset. Verify Vivaldi prices independently. Existing Google Sheets orders and old-origin favorites do not automatically migrate. Export/reconcile any real orders before moving.
6. Only after tests, update both GitHub main entry points to redirect to the Worker. Until then keep original Google Forms live.
Chinese ordering remains on the original Google Form. No bank API, payment confirmations manual. Global admin rate limit is 5 attempts then 15 minutes; a malicious visitor can temporarily lock out admin. One admin session at a time; expires after 30 minutes idle.
