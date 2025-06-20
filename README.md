# Personal Portfolio with Next.js

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app), featuring a full-stack implementation with MongoDB and Prisma.

## Features

- Modern UI with Tailwind CSS and Framer Motion
- Full-stack implementation with Next.js API Routes
- MongoDB database with Prisma ORM
- Type-safe API endpoints with Zod validation
- User and Post management system

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your environment variables:
   - Copy `.env.example` to `.env`
   - Update the `DATABASE_URL` with your MongoDB connection string

4. Initialize Prisma:
   ```bash
   npx prisma generate
   ```

5. Run the development server:
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## API Endpoints

### Users
- `GET /api/users` - Get all users
- `POST /api/users` - Create a new user

### Posts
- `GET /api/posts` - Get all posts
- `POST /api/posts` - Create a new post
- `GET /api/posts/[id]` - Get a specific post
- `PATCH /api/posts/[id]` - Update a post
- `DELETE /api/posts/[id]` - Delete a post

## Database Schema

### User
- id: String (ObjectId)
- email: String (unique)
- name: String (optional)
- createdAt: DateTime
- updatedAt: DateTime
- posts: Post[]

### Post
- id: String (ObjectId)
- title: String
- content: String
- published: Boolean
- createdAt: DateTime
- updatedAt: DateTime
- author: User
- authorId: String (ObjectId)

## Learn More

To learn more about the technologies used in this project, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [MongoDB Documentation](https://docs.mongodb.com)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.
