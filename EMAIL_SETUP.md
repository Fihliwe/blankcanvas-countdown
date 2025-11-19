# Email Service Setup Guide

This project uses Web3Forms for handling newsletter subscriptions. Web3Forms is a free service that sends form submissions directly to your email without requiring a backend server.

## Setup Instructions

### 1. Get Your Web3Forms Access Key

1. Go to [https://web3forms.com](https://web3forms.com)
2. Click "Get Started Free" or "Create Access Key"
3. Enter the email address where you want to receive submissions: `sales@blankcanvasagency.co.za`
4. Verify your email address
5. Copy your Access Key

### 2. Configure Environment Variables

1. Open the `.env` file in the project root
2. Add your access key:
   ```
   VITE_WEB3FORMS_ACCESS_KEY=your_actual_access_key_here
   ```
3. Save the file

### 3. Test the Integration

1. Restart your development server if it's running
2. Fill out the newsletter form
3. Submit the form
4. Check the email inbox for `sales@blankcanvasagency.co.za`

## Features

- ✅ Direct email delivery to `sales@blankcanvasagency.co.za`
- ✅ No backend server required
- ✅ Free for up to 250 submissions/month
- ✅ Spam protection built-in
- ✅ Automatic fallback to mailto: if API key is not configured
- ✅ Form validation
- ✅ Success/error notifications

## Email Format

When a user submits the newsletter form, you'll receive an email with:
- **Subject**: New Newsletter Subscription - Blank Canvas Agency
- **From**: User's full name
- **Contains**:
  - First Name
  - Last Name
  - Company Name
  - Position
  - Email Address

## Alternative Email Services

If you prefer a different service, you can easily replace Web3Forms with:

### EmailJS
1. Sign up at [https://emailjs.com](https://emailjs.com)
2. Create an email service and template
3. Update the API call in `NewsletterDialog.tsx`

### Formspree
1. Sign up at [https://formspree.io](https://formspree.io)
2. Create a new form
3. Update the form submission endpoint

### Custom Backend
For production with high volume, consider:
- AWS SES (Simple Email Service)
- SendGrid
- Mailgun
- Custom Node.js/Express backend with Nodemailer

## Troubleshooting

### Form doesn't submit
- Check that `VITE_WEB3FORMS_ACCESS_KEY` is set in `.env`
- Verify the access key is correct
- Check browser console for error messages
- Ensure development server was restarted after adding the key

### Emails not arriving
- Check spam folder
- Verify the email address is verified in Web3Forms dashboard
- Check Web3Forms dashboard for submission logs

### Rate limits exceeded
- Free tier allows 250 submissions/month
- Upgrade your Web3Forms plan if needed
- Consider implementing your own backend solution

## Production Deployment

When deploying to production:
1. Add the environment variable to your hosting platform (Vercel, Netlify, etc.)
2. Never commit `.env` file to version control
3. Use the platform's environment variable settings:
   - **Vercel**: Project Settings → Environment Variables
   - **Netlify**: Site Settings → Build & Deploy → Environment
   - **Cloudflare Pages**: Settings → Environment Variables

## Security Notes

- The Access Key is safe to use in client-side code
- Web3Forms validates and sanitizes all submissions
- Built-in spam protection using honeypot fields
- Rate limiting prevents abuse
