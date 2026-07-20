# FlexCare Physiotherapy

## Google sign-in and Razorpay setup

Google sign-in is included in the booking form. Create a Google OAuth 2.0 **Web application** client, add your local and production URLs under *Authorized JavaScript origins*, then copy `.env.example` to `.env.local` and enter its client ID. Restart the app after adding it.

Razorpay Checkout is included, but payments deliberately require server endpoints; payment amounts and Razorpay secret keys must not be trusted or stored in browser code. Implement these endpoints on your server:

- `POST /api/payments/create-order` — validate the booking and create a Razorpay order with the Razorpay secret key. Return `{ id, amount, currency, key }`, where `key` is the public key ID.
- `POST /api/payments/verify` — verify `razorpay_signature` with the Razorpay secret key, record the paid booking, and return a 2xx response only if verification succeeds.

The Google identity token should also be verified on your server before creating a user session or account. The client UI only uses it to prefill booking details.

---

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
