# 🤖 AI Tools Showcase Dashboard

A modern, production-ready dashboard built with Next.js 14 (App Router), React, TypeScript, and Tailwind CSS to discover and explore AI tools.

## ✨ Features

- **Modern Tech Stack**: Next.js 14 App Router, React 18, TypeScript, Tailwind CSS
- **Authentication**: Mock auth with Firebase placeholder (easy to extend)
- **Responsive Design**: Mobile-first, works on all screen sizes
- **Dark/Light Mode**: Theme toggle with localStorage persistence
- **Category Filtering**: Filter by Text, Image, Audio, Video, Code, Productivity
- **Real-time Search**: Instant search across tool names and descriptions
- **Widgets**: Popular Tools and Recently Added sections
- **Clean Architecture**: Modular components, strict TypeScript, industry best practices

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm/yarn

### Installation

1. **Clone and navigate:**
   ```bash
   cd ai-tools-dashboard
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run development server:**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

5. **Login:**
   Use any email/password (demo mode)

## 📁 Project Structure

```
ai-tools-dashboard/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with theme provider
│   ├── page.tsx           # Home page (redirects)
│   ├── login/
│   │   └── page.tsx       # Login page
│   └── dashboard/
│       └── page.tsx       # Dashboard page
├── components/             # Reusable UI components
│   ├── Navbar.tsx         # Top navigation with theme toggle
│   ├── Sidebar.tsx        # Category navigation
│   ├── ToolCard.tsx       # Individual tool card
│   ├── PopularTools.tsx   # Popular tools widget
│   └── RecentlyAdded.tsx  # Recently added widget
├── layouts/
│   └── DashboardLayout.tsx # Dashboard layout wrapper
├── lib/
│   ├── firebase.ts        # Firebase config (placeholder)
│   └── theme-provider.tsx # Theme context provider
├── data/
│   └── tools.json         # Mock AI tools data
├── styles/
│   └── globals.css        # Global styles with Tailwind
├── types.ts               # TypeScript type definitions
└── [config files]         # Next.js, TypeScript, Tailwind configs
```

## 🎨 Key Components

### Navbar
- Logo and branding
- Dark/light theme toggle
- User avatar

### Sidebar
- Category filtering (7 categories)
- Quick stats
- Mobile-responsive with overlay

### ToolCard
- Tool icon and name
- Description
- Category badge
- Tags
- Visit Tool button (external link)

### Widgets
- **Popular Tools**: Shows featured tools
- **Recently Added**: Shows latest tools by date

## 🔧 Customization

### Adding New Tools

Edit `data/tools.json`:

```json
{
  "id": "13",
  "name": "Your Tool Name",
  "description": "Brief description",
  "category": "Text",
  "website": "https://example.com",
  "icon": "🎯",
  "tags": ["tag1", "tag2"],
  "featured": false,
  "dateAdded": "2024-02-07"
}
```

### Changing Colors

Edit `tailwind.config.js`:

```javascript
colors: {
  primary: {
    500: '#YOUR_COLOR',
    600: '#YOUR_COLOR',
    // ... etc
  },
}
```

### Modifying Categories

Edit `components/Sidebar.tsx`:

```typescript
const categories = [
  { name: 'YourCategory', icon: '🎯' },
  // ... etc
];
```

## 🔐 Firebase Integration (Optional)

### 1. Setup Firebase Project
1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com)
2. Enable Authentication (Email/Password)
3. Get your Firebase config

### 2. Configure Environment

Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

Add your Firebase credentials:
```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 3. Update Firebase Config

Uncomment the Firebase setup in `lib/firebase.ts`

### 4. Update Login Logic

Replace mock auth in `app/login/page.tsx`:

```typescript
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase';

const handleSubmit = async (e: FormEvent) => {
  e.preventDefault();
  try {
    await signInWithEmailAndPassword(auth, email, password);
    localStorage.setItem('isLoggedIn', 'true');
    router.push('/dashboard');
  } catch (error) {
    setError('Invalid credentials');
  }
};
```

## 📦 Build & Deploy

### Build for Production

```bash
npm run build
npm run start
```

### Deploy to Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm run build
# Deploy the .next folder
```

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **UI Library**: React 18
- **Language**: TypeScript 5 (strict mode)
- **Styling**: Tailwind CSS 3.4
- **Auth**: Firebase (placeholder, optional)
- **Icons**: Emoji (zero bundle impact)
- **Fonts**: Inter (Google Fonts)

## 📊 Features Breakdown

### Authentication
✅ Mock login (any email/password works)  
✅ Firebase ready (just uncomment config)  
✅ localStorage session management  
✅ Protected routes  

### Dashboard
✅ Real AI tools data (12 tools included)  
✅ Category filtering (7 categories)  
✅ Real-time search  
✅ Responsive grid layout  
✅ Empty state handling  

### UI/UX
✅ Dark/light mode  
✅ Smooth animations  
✅ Glass-morphism effects  
✅ Hover interactions  
✅ Mobile-friendly  
✅ Accessibility features  

## 🎯 Next Steps

### Easy Extensions (1-2 hours)
- [ ] Add more tools to data/tools.json
- [ ] Customize color scheme
- [ ] Add sorting options
- [ ] Implement favorites/bookmarks (localStorage)

### Medium Complexity (1-2 days)
- [ ] Enable real Firebase authentication
- [ ] Add tool submission form
- [ ] Implement user profiles
- [ ] Add comments/ratings

### Advanced Features (1+ week)
- [ ] Backend API (Next.js API routes)
- [ ] Database integration (Firestore/MongoDB)
- [ ] Admin dashboard
- [ ] Analytics integration
- [ ] Tool submission review system

## 🐛 Troubleshooting

**Issue**: Dark mode not persisting  
**Solution**: Check browser localStorage permissions

**Issue**: Build errors  
**Solution**: Delete `.next` folder and run `npm install` again

**Issue**: TypeScript errors  
**Solution**: Ensure all dependencies are installed: `npm install`

## 📝 Code Quality

- ✅ TypeScript strict mode enabled
- ✅ No `any` types used
- ✅ Proper error handling
- ✅ Clean component structure
- ✅ Reusable utilities
- ✅ Industry-standard naming

## 📄 License

MIT License - feel free to use for personal or commercial projects

## 🤝 Contributing

Contributions welcome! Feel free to submit issues or pull requests.

---

**Built with ❤️ using Next.js 14 App Router**