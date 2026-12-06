IT SUPPORT 24 - WEBSITE STARTER PACKAGE

UPLOAD
1. Extract this ZIP.
2. Upload the CONTENTS of this folder to your hosting public root (for GitHub Pages, upload/commit index.html plus css/, js/, partner.html and admin.html).
3. Keep the folder names exactly as provided: css and js.
4. Open index.html / your published website and test on mobile.

PAGES
- index.html: customer-facing services and service request form.
- partner.html: service partner registration enquiry form.
- admin.html: admin workflow preview.
- css/style.css: responsive design.
- js/main.js: customer form behavior.

CONTACT
The WhatsApp forms currently send enquiries to the previously supplied business number: 7395052192. Change 917395052192 in the HTML/JS files if this number changes.

BUSINESS MODEL
- Platform commission selected: 15% per completed service.
- Example: for a service amount of Rs. 2,000, platform commission is Rs. 300 and partner share is Rs. 1,700 (before any taxes, payment fees or agreed adjustments).
- Desired routing: automatically assign a request to the nearest eligible approved service partner; if unavailable/declined, try the next partner.

IMPORTANT LIMITATIONS
This is an uploadable STATIC WEBSITE STARTER, not a fully operational marketplace backend. The booking and partner forms open WhatsApp and require the user to press Send. The admin page is a preview only. No real account creation, database storage, GPS-distance matching, live partner notifications, payment collection, job status tracking or automatic commission payout is implemented.

To launch the actual marketplace, connect a backend such as Supabase (database, authentication and server-side functions), implement partner verification, capture customer consent for location, calculate distance securely, handle partner acceptance/timeout/fallback, and integrate a payment provider with appropriate legal, tax and privacy checks. Never store customer passwords or sensitive data in static files.
