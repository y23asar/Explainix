# Explainix
# AI Reel Generator 🎬

An AI-powered application that converts topics into animated reels, videos, memes, and visual explanations.

## 🚀 Features
- Generate 10–15 sec educational reels
- Create full-length videos (optional)
- Generate memes and concept images
- AI-powered script + voice + animation

## 🛠 Tech Stack
- Frontend: Next.js
- Backend: Node.js / FastAPI
- AI: OpenAI, Runway/Pika, ElevenLabs
- Video Processing: FFmpeg

## ⚙️ Setup

```bash
npm install
npm run dev


backend run 
node index.js

Note :
U NEED TO INSTALL THE FFMPEG
1. Install FFmpeg on Windows
Go to https://ffmpeg.org/download.html → Windows builds → download from https://www.gyan.dev/ffmpeg/builds/ → download ffmpeg-release-essentials.zip
Extract it, then add to PATH:
powershell# Replace with your actual extracted path
[System.Environment]::SetEnvironmentVariable("Path", $env:Path + ";C:\ffmpeg\bin", "Machine")
Then close and reopen PowerShell and verify:
powershell
ffmpeg -version

2. INSTALL THE RUNWAY PACKAGE
npm install @runwayml/sdk axios

