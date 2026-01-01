# 🔗 Deployment URLs & Resources

## Free Hosting Platforms

### Backend Hosting

| Platform | URL | Free Tier | Best For |
|----------|-----|-----------|----------|
| **Railway** ⭐ | [railway.app](https://railway.app) | 500 hrs/month + $5 credit | Easiest deployment |
| **Render** | [render.com](https://render.com) | 750 hrs/month | Reliable, auto-sleep |
| **Fly.io** | [fly.io](https://fly.io) | 3 VMs free | Advanced users |
| **Heroku** | [heroku.com](https://heroku.com) | No longer free | Not recommended |

### Frontend Hosting

| Platform | URL | Free Tier | Best For |
|----------|-----|-----------|----------|
| **Netlify** ⭐ | [netlify.com](https://netlify.com) | 100GB bandwidth | Easiest, best DX |
| **Vercel** | [vercel.com](https://vercel.com) | 100GB bandwidth | Next.js optimized |
| **GitHub Pages** | [pages.github.com](https://pages.github.com) | Unlimited | Static sites |
| **Cloudflare Pages** | [pages.cloudflare.com](https://pages.cloudflare.com) | Unlimited | Fast CDN |

---

## 🎯 Recommended Combination

**Best for Beginners:**
- Backend: **Railway** (easiest setup, auto-deploy from GitHub)
- Frontend: **Netlify** (drag-drop deployment, instant)

**Best for Advanced:**
- Backend: **Fly.io** (more control, better performance)
- Frontend: **Vercel** (excellent CI/CD, preview deployments)

---

## 📝 Account Setup Links

### Railway
1. Sign up: [railway.app/login](https://railway.app/login)
2. Connect GitHub
3. Create new project
4. Deploy from repo

### Netlify
1. Sign up: [app.netlify.com/signup](https://app.netlify.com/signup)
2. Drag & drop `dist` folder
3. Or connect GitHub for auto-deploy

---

## 🛠️ CLI Installation

### Netlify CLI
```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod
```

### Vercel CLI
```bash
npm install -g vercel
vercel login
vercel --prod
```

### Fly.io CLI
```bash
# Windows PowerShell
iwr https://fly.io/install.ps1 -useb | iex

fly auth login
fly launch
```

---

## 📚 Documentation Links

### Backend (Spring Boot)
- [Spring Boot Deployment Guide](https://spring.io/guides/gs/spring-boot/)
- [Railway Java Docs](https://docs.railway.app/languages/java)
- [Render Java Docs](https://render.com/docs/deploy-spring-boot)

### Frontend (Angular)
- [Angular Deployment Guide](https://angular.io/guide/deployment)
- [Netlify Angular Docs](https://docs.netlify.com/frameworks/angular/)
- [Vercel Angular Docs](https://vercel.com/guides/deploying-angular-with-vercel)

---

## 🔐 Environment Variables

### Backend (Railway/Render)
```
MAIL_USERNAME=your-email@gmail.com
MAIL_PASSWORD=your-app-password
SPRING_PROFILES_ACTIVE=prod
ALLOWED_ORIGINS=https://your-site.netlify.app
```

### Frontend (Netlify/Vercel)
```
NODE_VERSION=18
```

---

## 🧪 Testing URLs

After deployment, test these endpoints:

### Backend Health Check
```bash
curl https://your-app.railway.app/api/users
```

### Frontend
```
https://your-site.netlify.app
```

---

## 📊 Dashboard Links

### Railway
- Dashboard: [railway.app/dashboard](https://railway.app/dashboard)
- Logs: Project → Deployments → View Logs
- Metrics: Project → Metrics

### Netlify
- Dashboard: [app.netlify.com](https://app.netlify.com)
- Deploys: Site → Deploys
- Logs: Site → Deploys → Deploy Log

---

## 💰 Pricing (if you need to upgrade)

### Railway
- Free: $5 credit/month
- Hobby: $5/month
- Pro: $20/month

### Netlify
- Free: 100GB bandwidth
- Pro: $19/month
- Business: $99/month

---

## 🆘 Support Resources

### Railway
- Discord: [discord.gg/railway](https://discord.gg/railway)
- Docs: [docs.railway.app](https://docs.railway.app)
- Status: [status.railway.app](https://status.railway.app)

### Netlify
- Support: [answers.netlify.com](https://answers.netlify.com)
- Docs: [docs.netlify.com](https://docs.netlify.com)
- Status: [netlifystatus.com](https://netlifystatus.com)

---

## 🎓 Video Tutorials

### Railway Deployment
- [Railway + Spring Boot Tutorial](https://www.youtube.com/results?search_query=railway+spring+boot+deployment)

### Netlify Deployment
- [Netlify + Angular Tutorial](https://www.youtube.com/results?search_query=netlify+angular+deployment)

---

## ✅ Quick Links Checklist

Save these for easy access:

- [ ] Railway Dashboard: _________________
- [ ] Netlify Dashboard: _________________
- [ ] Backend URL: _________________
- [ ] Frontend URL: _________________
- [ ] GitHub Repository: _________________

---

**Pro Tip:** Bookmark your Railway and Netlify dashboards for quick access to logs and deployments!
