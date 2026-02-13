# Media Assets for Valentine's Day Website

This folder contains the media assets for the Valentine's Day interactive experience.

## Required Files

Please add the following files to this directory:

### 1. **pink-roses-bouquet.gif**
- Animated GIF of a pink roses bouquet
- Recommended: 400x400px or larger
- Used on Screen 2 (Welcome screen)
- Format: .gif (animated)

### 2. **curtain-opening.gif**
- Animated GIF showing curtains opening
- Recommended: 400x250px or larger
- Used on Screen 5 (Grand Reveal)
- Format: .gif (animated)

### 3. **Nishchay.mp4**
- Video file with the special message
- Recommended: MP4 format, H.264 codec
- Recommended resolution: 1280x720 or 1920x1080
- Used on Screen 6 (Video Reveal)
- Format: .mp4

## File Paths

All files should be placed directly in this `assets/` folder:
```
public/
└── assets/
    ├── pink-roses-bouquet.gif
    ├── curtain-opening.gif
    ├── Nishchay.mp4
    └── README.md (this file)
```

## Testing Without Files

The website includes error handling for missing media files. You can test the functionality with the placeholders in place, and the website will gracefully handle missing media.

## Installation Instructions

1. Replace the placeholder references with actual file paths
2. Ensure all media files are in the `public/assets/` directory
3. The HTML file (`public/valentine.html`) already references these paths:
   - `../public/assets/pink-roses-bouquet.gif`
   - `../public/assets/curtain-opening.gif`
   - `../public/assets/Nishchay.mp4`
