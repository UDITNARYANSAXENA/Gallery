# Image Gallery App

A modern, responsive image gallery application with user authentication, like functionality, admin dashboard for managing images, and role-based access control.

Built with React, Tailwind CSS, Clerk for authentication, and a custom backend API.

## Features

### Public (User) Side
- Browse all uploaded images in a beautiful grid
- Sort images by newest, oldest, or most popular
- Like / Unlike images (persisted per user)
- View personal liked images page
- Responsive design + dark mode support
- Smooth animations and hover effects

### Admin Side
- Protected admin dashboard (`/dashboard`)
- Upload new images with title
- Edit existing images (title + replace image)
- Delete images
- View list of all users with their total like counts
- Role-based protection (only users with `publicMetadata.role === 'admin'` can access)

### Authentication
- Powered by **Clerk** (email + social login)
- Smart post-login redirect: admins → dashboard, regular users → gallery
- Secure admin routes with custom guard

## Tech Stack

- **Frontend**: React 18, React Router v6, Tailwind CSS, Clerk React SDK
- **Authentication**: Clerk (JWT + session management)
- **API Client**: Custom `useApi` hook (axios-based assumed)
- **Styling**: Tailwind CSS + custom animations
- **Icons/UI**: Heroicons / SVG inline
- **Backend** (assumed): Node/Express/MongoDB (or any REST API) with endpoints:
  - `/api/images` (GET, POST, PUT, DELETE)
  - `/api/images/like/:id`
  - `/api/users` (admin-only: list users + like counts)

## Folder Structure
