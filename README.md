# Employee Dashboard

A modern and responsive Employee Dashboard built with React, TypeScript, Tailwind CSS v4, and Zustand. The application provides a centralized dashboard for managing employee-related information, including attendance, leave management, team directory, company announcements, and profile details. It features an intuitive and responsive interface that works seamlessly across desktop, tablet, and mobile devices.

To enhance the user experience, the project includes interactive charts, smooth animations, loading states, dark mode support, and an AI-powered announcement summarizer. Mock APIs and local JSON data are used to simulate backend services, making the application easy to run and test without requiring a server.

---

## Live Demo

- https://employees-dashboard-3rqw.onrender.com

---

## 🚀 Features

### Dashboard
- Employee Statistics
- Weekly Attendance Chart
- Recent Employees
- Upcoming Holidays
- Responsive Dashboard Cards

### Leave Management
- Leave Summary
- Leave Request Form
- Form Validation
- Leave History

### Team Directory
- Employee List
- Search Employees
- Department Filter
- Responsive Cards

### Company Announcements
- Announcement List
- AI Announcement Summarizer
- Expand/Collapse Announcements

### Additional Features
- Dark Mode 🌙
- Responsive Layout
- Mobile Sidebar
- Loading Skeleton
- Notification Bell
- Profile Page
- Smooth Animations using Framer Motion

---

## 🛠️ Tech Stack

| Technology | Description |
|------------|-------------|
| React 19 | Frontend Library |
| TypeScript | Vite |
| Tailwind CSS v4 | Styling |
| Zustand | State Management |
| React Router DOM | Routing |
| React Hook Form | Forms |
| Form Validation | Charts |
| Framer Motion | Animations |
| React Icons | Icons |
| React Hot Toast | Notifications |

---

## 📂 Project Structure

```
src/
│
├── assets/
├── components/
│   ├── ai/
│   ├── announcements/
│   ├── common/
│   ├── dashboard/
│   ├── layout/
│   ├── leave/
│   └── team/
│
├── layouts/
├── pages/
├── services/
├── store/
├── types/
├── utils/
├── App.tsx
├── index.css
└── main.tsx
```

---

## ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/vinaypoddar2000/employee_dashboard.git
```

Navigate to the project

```bash
cd employee-dashboard
```

Install dependencies

```bash
npm install
```

Start the development server

```bash
npm run dev
```

Open

```
http://localhost:5173
```

---

## 📊 Mock Data

The application uses local JSON files to simulate API responses.

- Announcements
- Attendance
- Employees
- Leave Summary

The mock API layer is located in:

```
src/services/api.ts
```

---

## 🤖 AI Feature

### AI Announcement Summarizer

The dashboard includes an AI-powered announcement summarizer that generates concise summaries of company announcements.

Current implementation:

- Mock AI summary generation

Can be easily extended to use:

- OpenAI API
- Gemini API
- Claude API

---

## 🌙 Dark Mode

Dark Mode is implemented using:

- next-themes
- Tailwind CSS v4

Users can switch between Light and Dark themes using the Theme Toggle in the navigation bar.

---

## 📱 Responsive Design

The application is fully responsive.

Supported devices:

- Desktop
- Tablet
- Mobile

Responsive features include:

- Mobile Sidebar
- Responsive Dashboard Cards
- Adaptive Layouts
- Responsive Tables and Forms

---

## 🎨 UI Highlights

- Modern HR Dashboard
- Reusable Components
- Smooth Animations
- Clean Typography
- Professional Color Palette
- Interactive Cards

---

## 🏗️ Architecture

```
Pages
      │
      ▼
Layouts
      │
      ▼
Components
      │
      ▼
Zustand Store
      │
      ▼
Mock API
      │
      ▼
Local JSON Data
```

---

## ⚖️ Trade-offs

- Used local JSON instead of a backend.
- AI summarization is mocked for demonstration.
- No authentication or authorization.
- No database persistence.

---

## 🔮 Future Improvements

- Authentication
- Real Backend APIs
- Email Notifications
- Leave Approval Workflow
- Role-based Access Control
- AI Chat Assistant
- Voice Search

---

## 👨‍💻 Author

Vinay Poddar