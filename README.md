# Intarumikwa Phone Store

A Kigali e-commerce storefront for premium phones, phone accessories and expert repairs. Brand colors follow the supplied logo: red, black and white. Contact details and the store location come from the supplied Instagram profile.

## Fresh deployment

1. Install Node.js 20 or newer and PostgreSQL.
2. Create an empty PostgreSQL database.
3. Clone this project. Copy .env.example to .env, then set DATABASE_URL, a unique SESSION_SECRET, INITIAL_ADMIN_EMAIL, and a new INITIAL_ADMIN_PASSWORD of at least 12 characters. The first admin is created only when the configured email does not exist. Existing passwords are never reset automatically.
4. Run npm install, npm run db:push, npm run build, then npm start.

The public catalog snapshot and its referenced product images are included under `public/uploads/products`. Private customer, order, admin, session, and payment records are not included. Put the app behind HTTPS before accepting customer accounts or payments.

## Store information

- Phone / WhatsApp: +250 784 196 098
- Location: Near Makuza Peace Plaza Parking, Kigali, Rwanda
- Instagram: https://www.instagram.com/intarumikwa4nes/
- Website: https://intarumikwaphones.com
