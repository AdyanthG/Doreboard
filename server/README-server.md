# DoreBoard API
Run:

cd server

npm i

npm run dev

Base URL: `http://localhost:4000/api`

Endpoints:
- `GET /posts?hashtag=tag`
- `POST /posts` `{author, content}`
- `POST /posts/:id/like`
- `POST /posts/:id/unlike`
- `GET /posts/:id/comments`
- `POST /posts/:id/comments` `{author, content}`
- `PATCH /posts/:id/comments/:commentId` `{content}`
- `DELETE /posts/:id/comments/:commentId`
- `GET /analytics/trending?limit=5`
