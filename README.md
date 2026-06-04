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


ARCHITECTURE OVERVIEW:

The system follows this pipeline:

1. Frontend (React / Expo)
   - User enters a topic or question
   - Sends request to backend API
   - Displays generated video (reel)

2. Backend (Node.js + Express)
   - Handles API requests from frontend
   - Routes requests to AI services
   - Manages overall workflow

3. AI Script Generation (Gemini API)
   - Takes user topic as input
   - Generates structured script in format:

     Scene 1: Hook  
     Scene 2: Explanation  
     Scene 3: Example  
     Scene 4: Conclusion  

4. Voice Generation (TTS)
   - Converts script into audio narration

5. Video Generation Module
   - Converts script into visual scenes
   - Combines visuals + audio
   - Produces final reel-style video

6. Response Flow
   - Backend returns video URL to frontend
   - Frontend displays the video
