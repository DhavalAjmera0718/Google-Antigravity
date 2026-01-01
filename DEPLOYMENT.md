# Deployment Guide - User Management System

This guide will help you deploy your full-stack application to free hosting platforms.

## 🎯 Deployment Architecture

- **Frontend (Angular)**: Netlify or Vercel
- **Backend (Spring Boot)**: Railway, Render, or Fly.io

---

## 📦 Part 1: Deploy Backend (Spring Boot API)

### Option A: Railway (Recommended - Easiest)

1. **Create Railway Account**
   - Go to [railway.app](https://railway.app)
   - Sign up with GitHub

2. **Deploy Backend**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Connect your GitHub account
   - Select your repository
   - Railway will auto-detect the Spring Boot app
   - Click "Deploy"

3. **Configure Environment**
   - Go to your project settings
   - Add environment variables:
     ```
     MAIL_USERNAME=your-email@gmail.com
     MAIL_PASSWORD=your-app-password
     ```

4. **Get Your Backend URL**
   - Railway will provide a URL like: `https://your-app.railway.app`
   - Copy this URL - you'll need it for frontend configuration

### Option B: Render

1. **Create Render Account**
   - Go to [render.com](https://render.com)
   - Sign up with GitHub

2. **Deploy Backend**
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Configure:
     - **Name**: user-management-api
     - **Environment**: Java
     - **Build Command**: `./mvnw clean package -DskipTests`
     - **Start Command**: `java -jar target/user-management-api-1.0.0.jar`
     - **Instance Type**: Free

3. **Add Environment Variables**
   ```
   SPRING_PROFILES_ACTIVE=prod
   MAIL_USERNAME=your-email@gmail.com
   MAIL_PASSWORD=your-app-password
   ```

4. **Get Your Backend URL**
   - Render will provide a URL like: `https://your-app.onrender.com`

### Option C: Fly.io

1. **Install Fly CLI**
   ```bash
   # Windows (PowerShell)
   iwr https://fly.io/install.ps1 -useb | iex
   ```

2. **Login and Deploy**
   ```bash
   cd backend
   fly auth login
   fly launch
   fly deploy
   ```

---

## 🎨 Part 2: Deploy Frontend (Angular)

### Option A: Netlify (Recommended)

#### Method 1: Using Netlify CLI (Fastest)

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Update Frontend Environment**
   - Open `frontend/src/environments/environment.prod.ts`
   - Replace `your-backend-app.railway.app` with your actual backend URL:
   ```typescript
   export const environment = {
       production: true,
       apiUrl: 'https://your-actual-backend-url.railway.app/api/users'
   };
   ```

3. **Build and Deploy**
   ```bash
   cd frontend
   npm install
   npm run build
   netlify deploy --prod
   ```

4. **Follow Prompts**
   - Create & configure a new site
   - Publish directory: `dist/frontend/browser`

#### Method 2: Using Netlify Dashboard

1. **Build Frontend Locally**
   ```bash
   cd frontend
   npm install
   npm run build
   ```

2. **Deploy to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Sign up/Login
   - Drag and drop the `frontend/dist/frontend/browser` folder
   - Your site will be live instantly!

#### Method 3: Continuous Deployment from GitHub

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin your-repo-url
   git push -u origin main
   ```

2. **Connect to Netlify**
   - Go to Netlify Dashboard
   - Click "Add new site" → "Import an existing project"
   - Connect to GitHub
   - Select your repository
   - Configure build settings:
     - **Base directory**: `frontend`
     - **Build command**: `npm install && npm run build`
     - **Publish directory**: `frontend/dist/frontend/browser`

3. **Add Environment Variable**
   - In Netlify site settings → Environment variables
   - Add: `NODE_VERSION` = `18`

### Option B: Vercel

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Update Environment**
   - Update `frontend/src/environments/environment.prod.ts` with your backend URL

3. **Deploy**
   ```bash
   cd frontend
   vercel --prod
   ```

---

## 🔧 Part 3: Final Configuration

### 1. Update CORS in Backend

After deploying frontend, update `backend/src/main/resources/application-prod.properties`:

```properties
spring.web.cors.allowed-origins=https://your-netlify-site.netlify.app
```

Redeploy backend after this change.

### 2. Update Frontend API URL

In `frontend/src/environments/environment.prod.ts`:

```typescript
export const environment = {
    production: true,
    apiUrl: 'https://your-backend-url.railway.app/api/users'
};
```

Rebuild and redeploy frontend.

---

## 🚀 Quick Deployment Commands

### Deploy Backend to Railway
```bash
# Push to GitHub first
git init
git add .
git commit -m "Deploy backend"
git push

# Then deploy via Railway dashboard
```

### Deploy Frontend to Netlify
```bash
cd frontend

# Update environment.prod.ts with backend URL first!

npm install
npm run build
netlify deploy --prod
```

---

## 📝 Important Notes

### Email Configuration
- The app uses Gmail SMTP for sending emails
- **Security Warning**: Your email credentials are currently hardcoded
- **Recommended**: Use environment variables:
  1. In Railway/Render, add environment variables:
     - `MAIL_USERNAME=your-email@gmail.com`
     - `MAIL_PASSWORD=your-app-password`
  2. Update `application-prod.properties` to use these variables (already configured)

### Database
- Currently using H2 in-memory database (data resets on restart)
- For persistent data, consider upgrading to:
  - PostgreSQL (free tier on Railway/Render)
  - MySQL (free tier on PlanetScale)

### Free Tier Limitations
- **Railway**: 500 hours/month, $5 credit
- **Render**: Apps sleep after 15 min of inactivity
- **Netlify**: 100GB bandwidth/month
- **Vercel**: 100GB bandwidth/month

---

## 🧪 Testing Your Deployment

1. **Test Backend**
   ```bash
   curl https://your-backend-url.railway.app/api/users
   ```

2. **Test Frontend**
   - Open `https://your-site.netlify.app`
   - Try creating a user
   - Check if email is sent

---

## 🐛 Troubleshooting

### Backend Issues
- **App not starting**: Check logs in Railway/Render dashboard
- **CORS errors**: Verify `allowed-origins` includes your frontend URL
- **Email not sending**: Check Gmail app password is correct

### Frontend Issues
- **API calls failing**: Verify `environment.prod.ts` has correct backend URL
- **Build errors**: Ensure Node version is 18+
- **404 errors**: Check Netlify redirects are configured (netlify.toml)

---

## 📚 Additional Resources

- [Railway Documentation](https://docs.railway.app)
- [Netlify Documentation](https://docs.netlify.com)
- [Render Documentation](https://render.com/docs)
- [Vercel Documentation](https://vercel.com/docs)

---

## 🎉 Success Checklist

- [ ] Backend deployed and accessible
- [ ] Frontend deployed and accessible
- [ ] Frontend can communicate with backend
- [ ] CORS configured correctly
- [ ] Email functionality working
- [ ] All CRUD operations working

---

**Need Help?** Check the logs in your hosting platform's dashboard for detailed error messages.
