## DIAGNOSTIC TEST - Navigation Issue

### Test 1: Verify Routes Exist
Check if these files exist:
- ✅ `/src/app/page.tsx` (Home)
- ✅ `/src/app/dashboard/page.tsx` (Dashboard)
- ✅ `/src/app/signals/page.tsx` (Signals)
- ✅ `/src/app/news/page.tsx` (Intelligence/News)
- ✅ `/src/app/entity/[address]/page.tsx` (Observatory)

### Test 2: Check Navbar Links
Navbar should have these links:
```tsx
{ name: 'Dashboard', path: '/dashboard' },
{ name: 'Signals', path: '/signals' },
{ name: 'Intelligence', path: '/news' },
{ name: 'Observatory', path: '/entity/JumpTrading' },
```

### Test 3: Browser Console Check
When clicking a menu item, check console for:
1. Any React errors
2. Navigation errors
3. 404 errors
4. Hydration errors

### Test 4: Network Tab
Check if clicking menu items triggers:
- New page requests
- JavaScript chunk loading
- Any failed requests

### Possible Root Causes

#### 1. **Link Component Not Working**
- Check if `next/link` is imported correctly
- Verify `href` prop is set correctly
- Check if there's any `onClick` preventing default behavior

#### 2. **ChainSelector Still Blocking (Most Likely)**
- Even though we removed the backdrop, the dropdown might still be open
- Check if `isOpen` state is stuck as `true`
- Verify click-outside detection is working

#### 3. **Z-Index Layering Issue**
Current z-index hierarchy:
- `z-0`: AnimatedBackground (pointer-events-none) ✅
- `z-40`: Sidebar (only on xl screens)
- `z-50`: Navbar, ChainSelector dropdown
- `z-[100]`: Login Modal (only when open)
- `z-[200]`: ProModal (only when open)

#### 4. **Framer Motion Animation Blocking**
- Check if any motion.div has `pointer-events: none` during animation
- Verify AnimatePresence is not leaving ghost elements

### Debugging Steps

1. **Open DevTools (F12)**
2. **Go to Elements tab**
3. **Use Element Picker (Ctrl+Shift+C)**
4. **Click on "Signals" menu item**
5. **Check what element is actually being clicked**
6. **Look at its z-index and pointer-events**

### Quick Fix to Test

Add this to Navbar temporarily to bypass Link:
```tsx
<a href={item.path} className="...">
  {item.name}
</a>
```

If this works, the issue is with Next.js Link component or client-side routing.

### Expected Behavior
- Click "Dashboard" → URL changes to `/dashboard`
- Click "Signals" → URL changes to `/signals`
- Click "Intelligence" → URL changes to `/news`
- Page content should update immediately

### Actual Behavior (User Reports)
- First click on Dashboard works ✅
- Subsequent clicks on other menu items don't work ❌
- UI becomes unresponsive ❌

### Hypothesis
The ChainSelector dropdown is opening (maybe invisibly) and the click-outside detection is not working properly, leaving an event listener that blocks all subsequent clicks.

### Next Test
Add console.log to ChainSelector to track state:
```tsx
useEffect(() => {
  console.log('ChainSelector isOpen:', isOpen);
}, [isOpen]);
```
