IT SUPPORT 24 WEBSITE UPDATE

Files: index.html, admin.html, partner.html. CSS is embedded inside each HTML page.

Upload all files/folders to the root of your GitHub Pages repository, replacing the old versions.

Features in this front-end demo:
- Right-side menu with Admin Login, Customer Registration, Book Service, Join Partner, Buy Devices and Sell Your Device.
- Admin demo screen to add product title, category, price and photo.
- Customer Buy Devices page with category filters and enquiry/order email link.
- Customer Sell Your Device form with photos, serial/IMEI, expected price, address and contact details; submissions go to aaloksharma461@gmail.com using FormSubmit.
- Service and partner forms send enquiries by email. First-time FormSubmit verification may be required.

IMPORTANT LIMITATION:
This is a front-end prototype for GitHub Pages. The admin login checks the email and user ID in browser code and is NOT secure authentication. Product listings are stored in localStorage on the admin browser only and will NOT sync to customer devices. For a real public marketplace, connect Supabase Auth, database and Storage; enforce admin role server-side. Do not publish confidential data or rely on this demo login for security.
