# 📋 Deployment Checklist

Use this checklist to ensure smooth deployment.

## Pre-Deployment

- [ ] Code is working locally (both frontend and backend running)
- [ ] All tests pass
- [ ] No sensitive data hardcoded (use environment variables)
- [ ] Git repository is up to date

## Backend Deployment (Railway)

- [ ] Created Railway account
- [ ] Connected GitHub repository
- [ ] Backend deployed successfully
- [ ] Backend URL copied (e.g., `https://your-app.railway.app`)
- [ ] Environment variables added:
  - [ ] `MAIL_USERNAME`
  - [ ] `MAIL_PASSWORD`
- [ ] Backend API tested: `curl https://your-app.railway.app/api/users`

## Frontend Configuration

- [ ] Updated `frontend/src/environments/environment.prod.ts` with backend URL
- [ ] Verified API URL is correct
- [ ] Built frontend: `npm run build`
- [ ] Build completed without errors

## Frontend Deployment (Netlify)

- [ ] Created Netlify account
- [ ] Deployed frontend (drag-drop or CLI)
- [ ] Frontend URL copied (e.g., `https://your-site.netlify.app`)
- [ ] Site loads correctly
- [ ] No console errors in browser

## CORS Configuration

- [ ] Added Netlify URL to backend CORS configuration
- [ ] Redeployed backend after CORS update
- [ ] Tested API calls from frontend

## Testing

- [ ] Frontend loads successfully
- [ ] Can view user list
- [ ] Can create new user
- [ ] Can edit existing user
- [ ] Can delete user
- [ ] Email is sent on user creation
- [ ] All CRUD operations work

## Security

- [ ] Email credentials moved to environment variables
- [ ] No sensitive data in repository
- [ ] CORS only allows your frontend domain
- [ ] H2 console disabled in production

## Documentation

- [ ] Updated README with live URLs
- [ ] Documented any deployment-specific configurations
- [ ] Added troubleshooting notes

## Post-Deployment

- [ ] Shared live URLs with team/stakeholders
- [ ] Monitored logs for errors
- [ ] Set up monitoring/alerts (optional)
- [ ] Documented any issues encountered

---

## 🎉 Deployment Complete!

Your application is now live and accessible to the world!

**Live URLs:**
- Frontend: `https://your-site.netlify.app`
- Backend: `https://your-app.railway.app`

---

## 📊 Monitoring

### Railway Dashboard
- View logs: Railway Dashboard → Your Project → Logs
- Monitor usage: Railway Dashboard → Your Project → Metrics

### Netlify Dashboard
- View deployments: Netlify Dashboard → Your Site → Deploys
- Monitor bandwidth: Netlify Dashboard → Your Site → Analytics

---

## 🔄 Redeployment

### Backend Changes
1. Push changes to GitHub
2. Railway auto-deploys (if connected to GitHub)
3. Or manually trigger deploy in Railway dashboard

### Frontend Changes
1. Update code
2. Run: `npm run build`
3. Run: `netlify deploy --prod`
4. Or push to GitHub (if using continuous deployment)

---

## 💡 Tips

- Keep your Railway and Netlify dashboards bookmarked
- Check logs regularly for any errors
- Monitor free tier usage to avoid surprises
- Consider upgrading to paid tier for production apps

---

**Congratulations on your deployment! 🚀**
