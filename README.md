# MyTasks - Personal Task Manager

A clean, modern task management application inspired by Todoist, built with React, Tailwind CSS, and Firebase.

## 🚀 Features

- **Task Management**: Create, view, and complete tasks.
- **Real-time Sync**: Powered by Firebase Firestore for instant updates across devices.
- **Projects**: Organize tasks by projects (Inbox, Today, etc.).
- **Responsive Design**: Mobile-friendly interface with a collapsible sidebar.
- **Modern UI**: Clean aesthetics utilizing the "Todoist Red" color scheme.

## 🛠️ Tech Stack

- **Frontend**: React (Vite)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **Database**: Firebase Firestore

## 📦 Installation & Setup

1. **Clone the repository** (if using git):
   ```bash
   git clone <repository-url>
   cd mytasks
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Firebase**:
   - Create a project in [Firebase Console](https://console.firebase.google.com/).
   - Add a Web App and copy the configuration.
   - Update `src/lib/firebase.js` with your keys.
   - Enable **Firestore Database** in test mode or with appropriate security rules.

4. **Start Development Server**:
   ```bash
   npm run dev
   ```

## 🏗️ Building for Production

To create an optimized production build:

```bash
npm run build
```

The output will be in the `dist/` directory, ready for deployment.

## ☁️ Deployment (Netlify)

This project is optimized for deployment on Netlify.

1. Run `npm run build`.
2. Drag and drop the `dist` folder into your Netlify dashboard.
3. Your app is live!

---

*Built with ❤️ for personal productivity.*
