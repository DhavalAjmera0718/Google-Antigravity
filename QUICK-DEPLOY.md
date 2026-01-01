# 🚀 Quick Deployment Guide

## Fastest Way to Deploy (5 Minutes)

### Step 1: Deploy Backend to Railway

1. Go to [railway.app](https://railway.app) and sign up with GitHub
2. Click **"New Project"** → **"Deploy from GitHub repo"**
3. Select this repository
4. Railway will automatically detect and deploy your Spring Boot app
5. Copy your backend URL (e.g., `https://your-app.railway.app`)

### Step 2: Update Frontend Configuration

1. Open `frontend/src/environments/environment.prod.ts`
2. Replace the URL with your Railway backend URL:
   ```typescript
   export const environment = {
       production: true,
       apiUrl: 'https://your-app.railway.app/api/users'  // Your Railway URL here
   };
   ```

### Step 3: Deploy Frontend to Netlify

#### Option A: Drag & Drop (Easiest)

1. Run the deployment script:
   ```bash
   deploy-frontend.bat
   ```
2. Go to [netlify.com](https://netlify.com) and sign up
3. Drag and drop the `frontend/dist/frontend/browser` folder
4. Done! Your site is live!

#### Option B: Netlify CLI

```bash
npm install -g netlify-cli
cd frontend
npm install
npm run build
netlify deploy --prod
```

### Step 4: Update CORS

1. Go back to Railway dashboard
2. Add environment variable:
   - Key: `ALLOWED_ORIGINS`
   - Value: `https://your-site.netlify.app`
3. Redeploy backend

---

## 🎯 Your Live URLs

After deployment, you'll have:

- **Frontend**: `https://your-site.netlify.app`
- **Backend API**: `https://your-app.railway.app`
- **API Endpoint**: `https://your-app.railway.app/api/users`

---

## ✅ Test Your Deployment

1. Open your Netlify URL
2. Try creating a new user
3. Check if the user appears in the list
4. Verify email is sent (check spam folder)

---

## 🆓 Free Tier Limits

- **Railway**: 500 hours/month + $5 credit
- **Netlify**: 100GB bandwidth/month
- Both are more than enough for testing and small projects!

---

## 🐛 Common Issues

**Problem**: Frontend can't connect to backend
- **Solution**: Check `environment.prod.ts` has correct backend URL

**Problem**: CORS error
- **Solution**: Add your Netlify URL to Railway environment variables

**Problem**: Email not sending
- **Solution**: Check Gmail app password in Railway environment variables

---

## 📞 Need Help?

Check the detailed guide: [DEPLOYMENT.md](./DEPLOYMENT.md)
