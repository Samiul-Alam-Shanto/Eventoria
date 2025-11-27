# ✨ Eventoria – Modern Event Management Frontend

### Next.js 16 • TailwindCSS 4 • DaisyUI 5 • React Query • RHF • Framer Motion

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js" />
  <img src="https://img.shields.io/badge/TailwindCSS-4-06B6D4?style=for-the-badge&logo=tailwindcss" />
  <img src="https://img.shields.io/badge/DaisyUI-5.5-5A0EF8?style=for-the-badge&logo=daisyui" />
  <img src="https://img.shields.io/badge/React_Query-v5-FF4154?style=for-the-badge&logo=reactquery" />
  <img src="https://img.shields.io/badge/NextAuth-4-000000?style=for-the-badge&logo=auth0" />
</p>

<p align="center">
  A beautifully crafted, production-ready event management frontend built with cutting-edge technologies and a fully decoupled backend architecture.
  The backend lives in another repository, and this frontend communicates with it through REST APIs.
</p>

---

## Live : https://eventoria-client.vercel.app

## 📚 Table of Contents

- [✨ Features](#-features)
- [🛠 Tech Stack](#-tech-stack)
- [⚙️ Installation](#️-installation)
- [🔐 Environment Variables](#-environment-variables)
- [🚀 Notes](#-deployment)
- [🤝 Contributing](#-contributing)
- [📜 License](#-license)
- [⭐ Support the Project](#-support-the-project)

---

# ✨ Features

✔ Fully responsive modern UI  
✔ Dynamic event pages  
✔ Global DaisyUI theming  
✔ Smooth Framer Motion animations  
✔ Fast API communication via Axios  
✔ React Query for caching, pagination, and invalidation  
✔ Authentication with NextAuth  
✔ Form handling with React Hook Form  
✔ Notifications using SweetAlert2 + React Hot Toast  
✔ Clean and scalable folder structure

---

# 🛠 Tech Stack

### **Frontend**

- Next.js 16 (App Router)
- React 19
- TailwindCSS v4
- DaisyUI v5
- Framer Motion
- React Hook Form
- TanStack React Query

### **Utilities**

- Axios
- SweetAlert2
- React Hot Toast
- React Icons
- React Type Animation

---

# ⚙️ Installation

1. Clone the repository

2. Install dependencies:

```bash
npm install
```

3. Start development server:

```bash
npm run dev
```

---

# 🔐 Environment Variables

Create a `.env.local` file in the root:

```
NEXT_PUBLIC_API_URL=https://your-backend-api.com/api
NEXTAUTH_SECRET=your-secret
NEXTAUTH_URL=http://localhost:3000
```

---

### Notes:

- Production API must be set in `.env.local`
- Enable CORS on backend
- Configure NextAuth URLs for production

---

# 🤝 Contributing

1. Fork the repo
2. Create a feature branch
3. Commit your awesome changes
4. Open a pull request

---

# 📜 License

Licensed under the **MIT License**.

---

# ⭐ Support the Project

If you like this project, give it a **star** ⭐ on GitHub!

<p align="center">Made with ❤️ using Next.js</p>
