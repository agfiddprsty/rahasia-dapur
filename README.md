# Rahasia Dapur - Food Recipe Application

A complete full-stack application for managing and viewing food recipes, featuring a Backend API, Web Dashboard, and Mobile App.

## 📂 Project Structure

- **backend/**: Node.js & Express API for data management.
- **web/**: React (Vite) web application for browsing recipes.
- **mobile/**: React Native (Expo) mobile application for on-the-go access.

---

## 🚀 Getting Started

Follow these instructions to set up and run the project locally.

### Prerequisites

Ensure you have the following installed:

- [Node.js](https://nodejs.org/) (LTS version recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [Expo Go](https://expo.dev/client) (for running the mobile app on a physical device)
- [Android Studio](https://developer.android.com/studio) / [Xcode](https://developer.apple.com/xcode/) (optional, for emulators)

---

## 🛠️ Installation & Running

### 1. Backend (API)

The backend runs on **port 5001**.

```bash
cd backend
npm install
npm run dev
```

### 2. Web Application

The web app typically runs on **port 5173**.

```bash
cd web
npm install
npm run dev
```

### 3. Mobile Application

The mobile app starts with Expo.

```bash
cd mobile
npm install
npx expo start
```

- Scan the QR code with **Expo Go** on your phone.
- Press `a` to run on Android Emulator.
- Press `i` to run on iOS Simulator (macOS only).

---

## 💻 Tech Stack

### Backend

- **Framework**: Express.js
- **Database**: MongoDB (via Mongoose)
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: Joi

### Web

- **Framework**: React (Vite)
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Icons**: Lucide React

### Mobile

- **Framework**: React Native (Expo)
- **Navigation**: React Navigation (Native Stack, Bottom Tabs)
- **State Management**: Zustand
- **HTTP Client**: Axios

---

## 📝 Features

- **User Authentication**: Login and Register (Web & Mobile).
- **Recipe Management**: Browse, search, and view recipe details.
- **Favorites**: Save favorite recipes (synced across platforms).
- **Responsive Design**: Optimized for both Desktop (Web) and Mobile devices.
