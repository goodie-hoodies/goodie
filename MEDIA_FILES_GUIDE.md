# Valentine's Day Experience - Media Files Guide

## Files You Need to Add

The Valentine's experience expects the following media files. Place them in the `public/assets/` folder:

### Required Media Files:

1. **`public/assets/pink-roses-bouquet.gif`**
   - Used in Screen 2 (Welcome screen)
   - Displays a pink roses bouquet animation
   - Recommended size: 400x400px or similar
   - Format: GIF (animated)

2. **`public/assets/curtain-opening.gif`**
   - Used in Screen 5 (The Grand Reveal)
   - Shows curtains opening animation
   - Recommended size: 400x300px or similar
   - Format: GIF (animated)

3. **`public/assets/Nishchay.mp4`**
   - Used in Screen 6 (Video Reveal)
   - Your special video message
   - Recommended format: MP4 (H.264 codec)
   - Recommended resolution: 1080p or 720p

## How to Add Files

1. Navigate to the `public/assets/` folder in your project
2. Add the three files with the exact names listed above
3. Once files are added, they will automatically appear in the experience

## File Names Summary

```
public/assets/pink-roses-bouquet.gif
public/assets/curtain-opening.gif
public/assets/Nishchay.mp4
```

## Current File Structure

```
/vercel/share/v0-project/
├── public/
│   ├── assets/          ← Add your files here
│   │   ├── pink-roses-bouquet.gif
│   │   ├── curtain-opening.gif
│   │   └── Nishchay.mp4
│   ├── valentine.html
│   └── index.html
├── styles/
│   └── valentine.css
├── scripts/
│   └── valentine.js
├── app/
│   ├── page.tsx         ← Main React component
│   └── layout.tsx
└── MEDIA_FILES_GUIDE.md ← This file
```

## Access Code

The validation code to unlock the experience is: **130307**

Share this code with the recipient along with the link to access the experience.

## Notes

- All file names are case-sensitive
- Ensure GIFs are optimized for web (reasonable file size)
- The video will have native video player controls
- Files are served from the `public/assets/` directory automatically
