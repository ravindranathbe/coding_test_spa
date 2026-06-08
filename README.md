# 🚀 Coding Test SPA - Frontend Dashboard

A modern, responsive, and feature-rich Single Page Application (SPA) dashboard built using **Nuxt 4**, **Vue 3**, and **Vuetify 3**. This application serves as the frontend for a Project, Task, and User Management System, featuring robust state management, secure session handling, and role-based client-side routing.

---

### Tech Stack & Badges

<div align="center">

[![Nuxt 4](https://img.shields.io/badge/Nuxt-00DC82?style=for-the-badge&logo=nuxt.js&logoColor=white)](https://nuxt.com/)
[![Vue 3](https://img.shields.io/badge/Vue.js-35495E?style=for-the-badge&logo=vue.js&logoColor=4FC08D)](https://vuejs.org/)
[![Vuetify 3](https://img.shields.io/badge/Vuetify-1867C0?style=for-the-badge&logo=vuetify&logoColor=AEDDFF)](https://vuetifyjs.com/)
[![Pinia](https://img.shields.io/badge/Pinia-FFE066?style=for-the-badge&logo=pinia&logoColor=black)](https://pinia.vuejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=FFD62B)](https://vitejs.dev/)

</div>

---

## 🌟 Key Features

- **🔐 Secure Authentication**: Cookie-based session tracking and token management utilizing Pinia stores and customized API composables.
- **👥 Role-Based Access Control**: Dynamic navigation drawer and page routing logic tailored to user roles (`Admin`, `Project Manager`, `Employee`).
- **📁 Projects Center**: Integrated project monitoring page for managing high-level project details.
- **📋 Tasks & Workflow**: Dynamic task tracker with custom work log management interfaces.
- **⚙️ Users Management**: Administration views to browse, create, and manage system users.
- **🎨 Premium UI/UX**: Designed using Vuetify 3 components, Google Fonts (Inter/Outfit), and Material Design Icons for a native and seamless interface.
- **🧹 Schema Validation**: Secure form state management powered by Vee-Validate and Yup validation.

---

## 📂 Project Directory Structure

The application adheres to the Nuxt 4 source layout:

```text
frontend/
├── app/                      # Application source directory
│   ├── components/           # Reusable Vuetify components (Login, snackbars, etc.)
│   ├── composables/          # Nuxt composables (useApi, auth, etc.)
│   ├── constants/            # Shared constants
│   ├── layouts/              # Theme layouts (default, auth, home)
│   ├── middleware/           # Route guards (auth, role checks)
│   ├── pages/                # Application views (Dashboard, login, projects, tasks, users)
│   ├── plugins/              # Client-side third-party plugins
│   ├── stores/               # Pinia stores (auth, task, project, user, workLog)
│   ├── types/                # TypeScript type definitions
│   └── utils/                # Utilities and navigation logic
├── public/                   # Static public assets
├── nuxt.config.ts            # Nuxt config file with Vuetify & Pinia integration
├── package.json              # App metadata and dependencies
└── tsconfig.json             # TypeScript configuration
```

---

## 🛠️ Getting Started

### 📋 Prerequisites

Ensure you have the following installed on your machine:

- **Node.js** (v18.x or higher recommended)
- **npm** (v9.x or higher) / **pnpm** / **yarn**

### 🔧 Configuration

1. Copy the template environment file to create your local `.env`:
   ```bash
   cp .env.example .env
   ```
2. Configure the API URL in `.env` to point to your backend service:
   ```env
   NUXT_PUBLIC_API_URL=http://localhost:8000/api
   ```

### 📦 Installation

Install project dependencies using your preferred package manager:

```bash
# npm
npm install
```

### 🚀 Running the Development Server

Start the application locally on `http://localhost:3000`:

```bash
# npm
npm run dev
```

### 🚀 Credentials to check pages

#### Admin:

Email: admin@example.com

Password: 123456


#### Project manager:

Email: pm1@example.com

Password: 123456


#### Employee:

Email: emp1@example.com

Password: 123456


### 🏗️ Building for Production

Compile and build the application:

```bash
# npm
npm run build
```

Preview the local production build:

```bash
# npm
npm run preview
```

---

## 🔒 Security and Linting

This codebase uses strict TypeScript configuration and conforms to Vue 3 composition API best practices. To inspect TypeScript declarations, run:

```bash
npx nuxi typecheck
```

---

_Developed as part of the Coding Test Suite._
