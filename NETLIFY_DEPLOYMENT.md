# Netlify Deployment Guide for TechgroveX

Complete step-by-step guide to deploy TechgroveX on Netlify.

---

## 📋 Prerequisites

- GitHub account with this repository
- Netlify account (free at netlify.com)
- MySQL database (Planetscale, AWS RDS, or other provider)
- OAuth credentials (if using authentication)

---

## 🚀 Step 1: Connect GitHub Repository

1. Go to [netlify.com](https://netlify.com)
2. Click **"New site from Git"**
3. Select **GitHub** as your Git provider
4. Authorize Netlify to access your GitHub account
5. Select the **techgrovex** repository
6. Click **"Connect"**

---

## ⚙️ Step 2: Configure Build Settings

Netlify should auto-detect the build settings. Verify:

- **Build command:** `npm run build`
- **Publish directory:** `dist/client`
- **Node version:** 22.13.0 (set in netlify.toml)

If not auto-detected, configure manually:

1. Go to **Site settings** → **Build & deploy** → **Build settings**
2. Set the values above
3. Save

---

## 🔑 Step 3: Set Environment Variables

1. Go to **Site settings** → **Build & deploy** → **Environment**
2. Click **"Edit variables"**
3. Add the following environment variables:

```
DATABASE_URL = mysql://user:password@host:3306/techgrovex
JWT_SECRET = your-secret-key-here
NODE_ENV = production
VITE_APP_ID = your-oauth-app-id
OAUTH_SERVER_URL = your-oauth-server-url
VITE_OAUTH_PORTAL_URL = your-oauth-portal-url
OWNER_NAME = Your Name
OWNER_OPEN_ID = your-open-id
BUILT_IN_FORGE_API_URL = your-api-url
BUILT_IN_FORGE_API_KEY = your-api-key
VITE_FRONTEND_FORGE_API_KEY = your-frontend-key
VITE_FRONTEND_FORGE_API_URL = your-frontend-api-url
VITE_APP_TITLE = TechgroveX — Enterprise Technology Solutions
VITE_APP_LOGO = https://your-logo-url.webp
```

4. Click **"Save"**

---

## 🗄️ Step 4: Set Up Database

### Option A: Planetscale (Recommended)

1. Create account at [planetscale.com](https://planetscale.com)
2. Create a new database
3. Get connection string: `mysql://user:password@host/database`
4. Use this as your `DATABASE_URL`

### Option B: AWS RDS

1. Create MySQL instance in AWS RDS
2. Get connection string
3. Use as `DATABASE_URL`

### Option C: Other MySQL Hosting

1. Use your MySQL provider's connection string
2. Set as `DATABASE_URL`

### Import Database Schema

1. Connect to your database using a client
2. Run the SQL from `techgrovex_complete_database.sql`
3. Verify tables created: `users`, `contactSubmissions`

---

## 📤 Step 5: Deploy

### Automatic Deployment

Once everything is configured:

1. Go back to your Netlify site
2. Click **"Deploy site"** or wait for automatic deployment
3. Netlify will:
   - Clone your repository
   - Install dependencies
   - Build the application
   - Deploy to CDN

### Manual Deployment

If you need to trigger a new deployment:

1. Go to **Deploys** tab
2. Click **"Trigger deploy"** → **"Deploy site"**

---

## ✅ Step 6: Verify Deployment

1. Once deployment completes, you'll get a Netlify URL (e.g., `https://techgrovex-abc123.netlify.app`)
2. Visit the URL to verify the site loads
3. Test all pages:
   - Home page loads with animations
   - Navigation works
   - Contact form submits
   - Dark/light mode toggle works
   - Mobile responsive

---

## 🔗 Step 7: Connect Custom Domain (Optional)

1. Go to **Site settings** → **Domain management** → **Custom domains**
2. Click **"Add custom domain"**
3. Enter your domain (e.g., `techgrovex.ca`)
4. Follow DNS configuration instructions
5. Netlify will auto-provision SSL certificate

---

## 🔐 Step 8: Enable SSL/HTTPS

Netlify automatically provides SSL certificates via Let's Encrypt.

1. Go to **Site settings** → **Domain management** → **HTTPS**
2. Verify SSL certificate is active
3. Enforce HTTPS:
   - Go to **Site settings** → **Build & deploy** → **Post processing**
   - Enable **"Force HTTPS"**

---

## 🚨 Troubleshooting

### Build Fails

**Error:** `npm ERR! code ENOENT`

**Solution:**
- Ensure `package.json` and `package-lock.json` are in repository
- Check Node version matches (22.13.0)
- Clear Netlify cache: **Site settings** → **Build & deploy** → **Clear cache and redeploy**

### Database Connection Error

**Error:** `Error: connect ECONNREFUSED`

**Solution:**
- Verify `DATABASE_URL` is correct
- Check database is accessible from Netlify's servers
- For Planetscale: ensure IP is whitelisted (or use password auth)
- Test connection locally first

### Environment Variables Not Working

**Error:** `undefined` in console

**Solution:**
- Verify variables are set in Netlify dashboard
- Ensure variable names match exactly (case-sensitive)
- Redeploy after adding variables
- Check `.env.example` for required variables

### Contact Form Not Submitting

**Error:** `404` or `CORS error`

**Solution:**
- Verify API endpoints in `server/routers.ts`
- Check `netlify.toml` redirects are correct
- Ensure database connection works
- Check browser console for specific errors

### Static Files Not Loading

**Error:** Images/CSS not loading

**Solution:**
- Verify files are in `client/public/` or referenced via URL
- Check file paths use forward slashes
- Ensure assets are uploaded to S3 (for external assets)
- Clear browser cache

---

## 📊 Monitoring & Analytics

### View Deployment Logs

1. Go to **Deploys** tab
2. Click on a deployment
3. View build logs and errors

### Monitor Performance

1. Go to **Analytics** tab
2. View traffic, errors, and performance metrics

### Set Up Notifications

1. Go to **Site settings** → **Build & deploy** → **Deploy notifications**
2. Add email or Slack notifications

---

## 🔄 Continuous Deployment

Every time you push to GitHub:

1. Netlify automatically detects the push
2. Triggers a new build
3. Deploys to production if build succeeds
4. Sends notification

To disable auto-deploy:

1. Go to **Site settings** → **Build & deploy** → **Deploy contexts**
2. Disable **"Auto publish"**

---

## 📝 Environment Variables Reference

| Variable | Purpose | Example |
|----------|---------|---------|
| `DATABASE_URL` | MySQL connection | `mysql://user:pass@host/db` |
| `JWT_SECRET` | Session signing | `your-secret-key` |
| `NODE_ENV` | Environment | `production` |
| `VITE_APP_TITLE` | Site title | `TechgroveX` |
| `VITE_APP_LOGO` | Logo URL | `https://...logo.webp` |

---

## 🎯 Performance Tips

1. **Enable Gzip Compression** — Netlify does this automatically
2. **Use CDN** — Netlify serves from global CDN
3. **Optimize Images** — Use WebP format
4. **Lazy Load Components** — React automatically does this
5. **Monitor Build Time** — Keep under 15 minutes

---

## 🔒 Security Best Practices

1. **Never commit secrets** — Use environment variables
2. **Use HTTPS** — Netlify provides free SSL
3. **Set security headers** — Configured in `netlify.toml`
4. **Validate input** — Contact form validates on server
5. **Rate limit** — Configure in backend

---

## 📞 Support

- **Netlify Docs:** https://docs.netlify.com
- **GitHub Issues:** https://github.com/asamcpa-byte/techgrovex/issues
- **Community:** https://community.netlify.com

---

## ✨ Next Steps

1. Deploy to Netlify
2. Test all functionality
3. Set up custom domain
4. Configure email notifications
5. Monitor performance
6. Plan future updates

---

**Your TechgroveX website is now live on Netlify!**

For additional help, see:
- `GITHUB_README.md` — Project overview
- `netlify.toml` — Configuration file
- `HOSTINGER_TECHGROVEX_SETUP.md` — Hostinger alternative

---

*Last Updated: 2026-06-11*  
*Version: 3214171c*
