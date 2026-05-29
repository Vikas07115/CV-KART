# CV KART

**CV KART** is a premium resume platform built on the MERN stack. Create professional, ATS-friendly resumes with a live editor, modern templates, and one-click PDF export.

**Author:** [Vikas Mehta](https://www.linkedin.com/in/vikas-mehta07)

## Features

- Google authentication & secure cloud storage
- Live split-screen resume editor with auto-save drafts
- Premium dashboard with completion analytics
- Two professional resume templates
- One-click PDF download
- Responsive design for all devices

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, Framer Motion, Redux Toolkit, MUI
- **Backend:** Node.js, Express, MongoDB, Mongoose
- **Auth:** Firebase Google Sign-In, JWT

## Quick Start

### Backend

```bash
cd server
npm install
cp .env.example .env
# Add MONGO_URI, JWT_SECRET, PORT
npm run dev
```

### Frontend

```bash
cd client
npm install
cp .env.example .env
# Add Firebase keys and optional VITE_API_URL=http://localhost:8080/api
npm run dev
```

## Environment

| Variable | Description |
|----------|-------------|
| `VITE_API_URL` | Backend API base (default: production Render URL) |
| Firebase config | Google sign-in (see `client/.env.example`) |

## Contact

- **LinkedIn:** https://www.linkedin.com/in/vikas-mehta07
- **GitHub:** https://github.com/Vikas07115
- **Email:** vikasmehta777777@gmail.com

## License

© Vikas Mehta. All rights reserved.
