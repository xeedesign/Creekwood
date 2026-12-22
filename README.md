<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/95055a59-54fd-4ccc-8ecd-db77824caf6f

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the EmailJS values in [.env](.env):
   `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY`
3. Run the app:
   `npm run dev`

In Netlify, set the same three variables under **Site configuration > Environment variables** and trigger a new deploy. Configure the EmailJS template's **To Email** as a fixed recipient (never a form variable). The contact form uses a honeypot field and EmailJS request throttling for spam protection.
