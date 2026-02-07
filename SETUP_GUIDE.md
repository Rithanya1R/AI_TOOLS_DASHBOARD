# 🚀 Complete Setup & Extension Guide

## Table of Contents
- [Quick Setup](#quick-setup)
- [Project Architecture](#project-architecture)
- [Adding Features](#adding-features)
- [Backend Integration](#backend-integration)
- [Deployment](#deployment)

---

## Quick Setup

### 1. Install Dependencies (First Time Only)

```bash
npm install
```

This installs:
- Next.js 14.2.0
- React 18.3.0
- TypeScript 5.4.5
- Tailwind CSS 3.4.3
- Firebase 10.12.0 (optional)

### 2. Run Development Server

```bash
npm run dev
```

Visit: http://localhost:3000

### 3. Login

Use **any email and password** - the app uses mock authentication by default.

---

## Project Architecture

### App Router Structure

```
app/
├── layout.tsx          # Root layout (theme provider)
├── page.tsx            # Home (redirects to login/dashboard)
├── login/
│   └── page.tsx        # Login page with form
└── dashboard/
    └── page.tsx        # Main dashboard with tools
```

**Key Points:**
- App Router uses file-based routing
- `layout.tsx` wraps all pages
- Client components use `'use client'` directive
- Server components are default (no directive needed)

### Component Flow

```
Layout (Root)
  └─ ThemeProvider
      └─ Page Content
          ├─ Navbar (theme toggle)
          ├─ Sidebar (categories)
          └─ Main Content
              ├─ ToolCard (x12)
              ├─ PopularTools widget
              └─ RecentlyAdded widget
```

### State Management

**Theme**: React Context (`lib/theme-provider.tsx`)
- Persisted in localStorage
- Applied via Tailwind dark: classes

**Auth**: localStorage
- `isLoggedIn` flag
- No real session management (mock only)

**Filters**: Component state
- Category filter (Sidebar → Dashboard)
- Search query (Dashboard local state)

---

## Adding Features

### Add a New Tool

1. Open `data/tools.json`
2. Add new tool object:

```json
{
  "id": "13",
  "name": "Jasper AI",
  "description": "AI content platform for marketing teams",
  "category": "Text",
  "website": "https://jasper.ai",
  "icon": "✨",
  "tags": ["marketing", "copywriting", "content"],
  "featured": true,
  "dateAdded": "2024-02-07"
}
```

3. Save and refresh - it appears automatically!

### Add a New Category

1. Update TypeScript type in `types.ts`:

```typescript
export type Category = 'Text' | 'Image' | 'Audio' | 'Video' | 'Code' | 'Productivity' | 'Marketing' | 'Other';
```

2. Add to sidebar in `components/Sidebar.tsx`:

```typescript
const categories = [
  // ... existing categories
  { name: 'Marketing', icon: '📢' },
];
```

3. Add color to `components/ToolCard.tsx`:

```typescript
const categoryColors = {
  // ... existing colors
  Marketing: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300',
};
```

### Add Sorting Options

In `app/dashboard/page.tsx`, add sort state:

```typescript
const [sortBy, setSortBy] = useState<'name' | 'date'>('name');

// Sort tools
const sortedTools = [...filteredTools].sort((a, b) => {
  if (sortBy === 'name') {
    return a.name.localeCompare(b.name);
  } else {
    return (b.dateAdded || '').localeCompare(a.dateAdded || '');
  }
});

// UI
<select 
  value={sortBy} 
  onChange={(e) => setSortBy(e.target.value as any)}
  className="..."
>
  <option value="name">Sort by Name</option>
  <option value="date">Sort by Date</option>
</select>
```

### Add Favorites (localStorage)

1. Create hook `lib/use-favorites.ts`:

```typescript
'use client';

import { useState, useEffect } from 'react';

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('favorites');
    if (saved) setFavorites(JSON.parse(saved));
  }, []);

  const toggleFavorite = (id: string) => {
    const updated = favorites.includes(id)
      ? favorites.filter(f => f !== id)
      : [...favorites, id];
    setFavorites(updated);
    localStorage.setItem('favorites', JSON.stringify(updated));
  };

  return { favorites, toggleFavorite };
}
```

2. Use in `ToolCard.tsx`:

```typescript
import { useFavorites } from '@/lib/use-favorites';

// In component
const { favorites, toggleFavorite } = useFavorites();
const isFavorite = favorites.includes(tool.id);

// UI
<button onClick={() => toggleFavorite(tool.id)}>
  {isFavorite ? '❤️' : '🤍'}
</button>
```

---

## Backend Integration

### Option 1: Firebase (Recommended for Quick Start)

#### Setup

1. Create Firebase project
2. Enable Authentication → Email/Password
3. Enable Firestore Database

#### Configure

1. Copy `.env.example` to `.env.local`
2. Add Firebase credentials
3. Uncomment code in `lib/firebase.ts`

#### Update Login

Replace in `app/login/page.tsx`:

```typescript
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase';

const handleSubmit = async (e: FormEvent) => {
  e.preventDefault();
  setLoading(true);
  
  try {
    const result = await signInWithEmailAndPassword(auth, email, password);
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userId', result.user.uid);
    router.push('/dashboard');
  } catch (error: any) {
    setError(error.message);
  } finally {
    setLoading(false);
  }
};
```

#### Store Tools in Firestore

```typescript
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';

// Fetch tools
const fetchTools = async () => {
  const querySnapshot = await getDocs(collection(db, 'tools'));
  return querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
};
```

### Option 2: Next.js API Routes

#### Create API endpoint

`app/api/tools/route.ts`:

```typescript
import { NextResponse } from 'next/server';
import toolsData from '@/data/tools.json';

export async function GET() {
  return NextResponse.json(toolsData.tools);
}

export async function POST(request: Request) {
  const tool = await request.json();
  // Save to database
  return NextResponse.json({ success: true, tool });
}
```

#### Fetch in component

```typescript
'use client';

import { useEffect, useState } from 'react';

const [tools, setTools] = useState([]);

useEffect(() => {
  fetch('/api/tools')
    .then(res => res.json())
    .then(data => setTools(data));
}, []);
```

### Option 3: External API

```typescript
const fetchTools = async () => {
  const response = await fetch('https://your-api.com/tools', {
    headers: {
      'Authorization': `Bearer ${process.env.NEXT_PUBLIC_API_KEY}`,
    },
  });
  return response.json();
};
```

---

## Deployment

### Vercel (Easiest)

1. Push to GitHub
2. Connect to Vercel: https://vercel.com/new
3. Deploy automatically

**Environment Variables:**
- Add Firebase keys in Vercel dashboard
- Project Settings → Environment Variables

### Netlify

```bash
npm run build
```

Deploy the `.next` folder via Netlify dashboard

### Docker

Create `Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

Build and run:

```bash
docker build -t ai-tools-dashboard .
docker run -p 3000:3000 ai-tools-dashboard
```

---

## Performance Optimization

### 1. Image Optimization

Replace emoji with Next.js Image:

```typescript
import Image from 'next/image';

<Image 
  src={tool.iconUrl} 
  alt={tool.name}
  width={40}
  height={40}
/>
```

### 2. Code Splitting

Already handled by Next.js App Router automatically!

### 3. Lazy Loading

```typescript
import dynamic from 'next/dynamic';

const ToolCard = dynamic(() => import('@/components/ToolCard'), {
  loading: () => <div>Loading...</div>,
});
```

### 4. Caching

Use Next.js cache:

```typescript
// In API route
export const revalidate = 3600; // Revalidate every hour

export async function GET() {
  const tools = await fetchTools();
  return NextResponse.json(tools);
}
```

---

## Testing

### Unit Tests (Jest + React Testing Library)

Install:
```bash
npm install -D jest @testing-library/react @testing-library/jest-dom
```

Create `__tests__/ToolCard.test.tsx`:

```typescript
import { render, screen } from '@testing-library/react';
import ToolCard from '@/components/ToolCard';

test('renders tool card', () => {
  const tool = {
    id: '1',
    name: 'Test Tool',
    description: 'Test description',
    category: 'Text',
    website: 'https://test.com',
  };
  
  render(<ToolCard tool={tool} />);
  expect(screen.getByText('Test Tool')).toBeInTheDocument();
});
```

---

## Common Issues

### TypeScript Errors

```bash
# Delete cache
rm -rf .next

# Reinstall
npm install

# Rebuild
npm run build
```

### Environment Variables Not Loading

- Restart dev server after adding .env.local
- Prefix with `NEXT_PUBLIC_` for client-side access

### Dark Mode Not Persisting

Check browser localStorage permissions (some browsers block in private mode)

---

## Advanced Topics

### Server-Side Rendering (SSR)

Make dashboard page SSR:

```typescript
// Remove 'use client'
export default async function DashboardPage() {
  const tools = await fetchTools(); // Server-side fetch
  
  return (
    // Return JSX directly (no hooks)
  );
}
```

### Incremental Static Regeneration (ISR)

```typescript
export const revalidate = 60; // Revalidate every 60 seconds

export default async function DashboardPage() {
  const tools = await fetchTools();
  return <div>...</div>;
}
```

### Route Handlers

Create `app/api/auth/route.ts`:

```typescript
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const { email, password } = await request.json();
  // Authenticate user
  return NextResponse.json({ success: true });
}
```

---

## Need Help?

- **Next.js Docs**: https://nextjs.org/docs
- **Tailwind Docs**: https://tailwindcss.com/docs
- **Firebase Docs**: https://firebase.google.com/docs

---

**Happy Coding! 🚀**