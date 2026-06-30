# PENG Chhatith Full Stack Portfolio CMS

## Run project

```powershell
copy .env.example .env
npm install
npx prisma migrate dev --name init
npm run seed
npm run dev
```

Open:

```text
http://localhost:3000
```

Admin login:

```text
http://localhost:3000/admin/login
Email: pengchhaitith@gmail.com
Password: 123456
```

## Important folders

```text
src/app/admin        Owner dashboard pages
src/app/api          API routes for CRUD and upload
src/components       Public components
src/components/admin Admin reusable components
src/lib             Prisma, auth, CRUD helper
prisma              Database schema and seed data
public/images       Static images such as profile.png
public/uploads      Uploaded activities, albums, lessons, projects
```

## Upload profile image

Replace:

```text
public/images/profile.png
```

with your real photo.

## Features

- Owner login
- Add/edit/delete activities
- Upload cover image and multiple album images
- Add/edit/delete study history
- Edit profile and contact information
- Add/edit/delete work experience
- Add/edit/delete skills
- Add/edit/delete projects
- Share lessons by category with file upload and code section
