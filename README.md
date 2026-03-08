# Quick Picks - Weekly Options Watchlist

A mobile-first web app for sharing your weekly options watchlist with plain-English explanations.

## 🚀 Quick Deploy to Vercel

1. Push this code to GitHub
2. Go to [vercel.com](https://vercel.com) and sign up with GitHub
3. Click "New Project" → Import your `quickpicks` repo
4. Click "Deploy" - that's it!

## ⚙️ Setup

### 1. Add Your Affiliate Links
Edit `pages/index.js` and find this section near the top:

```javascript
const AFFILIATE_LINKS = {
  webull: "https://a.webull.com/YOUR_REFERRAL_CODE",
  robinhood: "https://join.robinhood.com/YOUR_REFERRAL_CODE",
};
```

Replace with your actual referral links.

### 2. Change Admin Password
Find this line and change the password:

```javascript
const ADMIN_PASSWORD = "quickpicks2025";
```

### 3. Access Admin Panel
1. Go to your site
2. Scroll to bottom
3. Click the "•••" 
4. Enter your password
5. Add/edit/delete picks!

## 📧 Email Subscribers

Currently emails are stored in localStorage (browser storage). To actually send emails:

**Option 1: Mailchimp (Free up to 500 contacts)**
- Sign up at mailchimp.com
- Create an audience
- Get your API key
- Add Mailchimp integration (I can help with this)

**Option 2: ConvertKit (Free up to 1,000 contacts)**
- Sign up at convertkit.com
- Better for creators
- Easy form embedding

## 💰 Affiliate Programs

**Webull:**
- Go to webull.com → Menu → More → Invite Friends
- Copy your referral link
- Pays $30-75 per funded account

**Robinhood:**
- Open app → Free Stocks → Share
- Copy your link  
- Pays $20-50 per signup

## 🛠 Local Development

```bash
npm install
npm run dev
```

Open http://localhost:3000

## 📱 Features

- ✅ Mobile-first design
- ✅ Email capture
- ✅ Admin panel (no code editing)
- ✅ P&L calculator
- ✅ Plain-English explanations
- ✅ Affiliate CTAs
- ✅ Legal disclaimer

---

Made with ⚡ for young traders figuring it out
