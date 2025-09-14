DoreBoard — Change++ Fall 2025 Coding Challenge

Name: Adyanth Ganesh
Email: adyanth.ganesh@vanderbilt.edu

Overview
A small campus-flavored social app. Users can post, like/unlike, and comment. Hashtags highlight and filter the feed. Trending panel shows popular tags. Persistent SQLite storage.

How to run
1) Backend
   cd server
   npm i
   npm run dev
   → http://localhost:4000/api/health

2) Frontend
   cd client
   npm i
   npm run dev
   → http://localhost:5173

API (REST)
GET  /api/posts?hashtag=tag
POST /api/posts                   {author, content}
POST /api/posts/:id/like
POST /api/posts/:id/unlike
GET  /api/posts/:id/comments
POST /api/posts/:id/comments      {author, content}
PATCH /api/posts/:id/comments/:commentId  {content}
DELETE /api/posts/:id/comments/:commentId
GET  /api/analytics/trending?limit=5

Notes
- SQLite DB file auto-creates on first run in /server.
- Small client-side profanity guard and a subtle button pulse when typing “#anchor”.
- Clean separation of routes and basic validation.

Reflection (≤100 words)
I kept the stack minimal: Express + SQLite for fast persistence and a responsive React UI. The focus was readable structure, small endpoints, and a crisp UX (hashtags + trending). If extended, next steps would be auth, image uploads, and pagination.

Feedback
The prompt is clear and fun; a short example of request/response JSON would help beginners.
