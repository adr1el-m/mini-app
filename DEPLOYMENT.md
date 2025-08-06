# Deployment Guide - Campus Mini App Challenge

## 🚀 Ready to Deploy

Your Base Social Mini App is ready for deployment! Here's how to get it live for the Campus Mini App Challenge.

## 📦 Build for Production

1. **Build the application**:
```bash
npm run build
```

2. **Test the build locally**:
```bash
npm run preview
```

## 🌐 Deployment Options

### Option 1: Vercel (Recommended)
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts to deploy

### Option 2: Netlify
1. Install Netlify CLI: `npm i -g netlify-cli`
2. Run: `netlify deploy`
3. Follow the prompts to deploy

### Option 3: GitHub Pages
1. Push code to GitHub
2. Enable GitHub Pages in repository settings
3. Set source to GitHub Actions

### Option 4: IPFS (Decentralized)
1. Build the app: `npm run build`
2. Upload `dist/` folder to IPFS
3. Use IPFS gateway URL

## 🔧 Environment Variables

If you add real MiniKit integration later, you may need:
```env
VITE_WALLET_CONNECT_PROJECT_ID=your_project_id
VITE_BASE_RPC_URL=your_base_rpc_url
```

## 📋 Submission Checklist

Before submitting to the challenge:

- ✅ **App is functional**: All features work correctly
- ✅ **MiniKit integration**: Ready for real MiniKit (currently mocked)
- ✅ **Base network**: Configured for Base (Ethereum L2)
- ✅ **Responsive design**: Works on mobile and desktop
- ✅ **Modern UI**: Beautiful, professional design
- ✅ **Social features**: Posts, likes, interactions
- ✅ **Documentation**: README and demo guide included

## 🎯 Challenge Submission

When submitting to the Campus Mini App Challenge:

1. **Repository URL**: Link to your GitHub repository
2. **Live Demo URL**: Link to your deployed application
3. **University Name**: Your school/university
4. **Team Information**: Your name or team name
5. **Description**: Brief description of your mini app

## 🏆 Judging Criteria

Your app will be judged on:
- **Functionality**: Does it work as intended?
- **Creativity**: Is it innovative and unique?
- **Usability**: Is it easy to use and intuitive?
- **MiniKit Integration**: Proper use of Base's MiniKit
- **Design**: Modern, beautiful UI/UX

## 🚀 Final Steps

1. **Test thoroughly**: Make sure everything works
2. **Deploy**: Choose your preferred platform
3. **Document**: Update README with live demo link
4. **Submit**: Submit to the Campus Mini App Challenge
5. **Share**: Share your creation with the community!

---

**Good luck with your submission! 🎉** 