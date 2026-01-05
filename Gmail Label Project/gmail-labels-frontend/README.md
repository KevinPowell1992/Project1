# Gmail Labels Frontend

A modern, full-stack React application for managing Gmail labels with a beautiful Material UI interface.

## 🎯 Project Overview

This is the frontend application for the gPanel Cloud Integration coding challenge. It provides a complete interface to manage Gmail labels through CRUD operations (Create, Read, Update, Delete).

## ✨ Features

- **List Gmail Labels** - View all labels in a beautiful MUI DataGrid with pagination
- **Create New Labels** - Add new labels with form validation
- **Update Labels** - Edit existing labels
- **Delete Labels** - Remove labels with confirmation
- **View Label Details** - Click on any label to see detailed information
- **Real-time Notifications** - Snackbar alerts for all operations
- **Responsive Design** - Beautiful gradient UI with smooth animations

## 🛠️ Tech Stack

### Required Dependencies (As per challenge requirements)
- **React 19** with TypeScript
- **Material UI (MUI)** v7 - UI components and DataGrid
- **TanStack Query** v5 - Server state management
- **React Router** v7 - Client-side routing
- **React Hook Form** v7 - Form handling and validation

### Additional Tools
- **Axios** - HTTP client for API calls
- **Vite** - Build tool and dev server
- **TypeScript** - Type safety

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Backend API running (Java Spring Boot)

## 🚀 Quick Start

### 1. Clone/Extract the Project

```bash
cd gmail-labels-frontend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Backend URL

Update the API URL in `src/api/gmailApi.ts`:

```typescript
const API_URL = 'http://localhost:8080/api/labels'; // Your backend URL
```

### 4. Start Development Server

```bash
npm run dev
```

The application will open at `http://localhost:5173`

## 📁 Project Structure

```
src/
├── api/
│   └── gmailApi.ts              # Backend API integration
├── components/
│   ├── Container.tsx            # Layout wrapper
│   ├── LabelDetails.tsx         # Label details page
│   ├── LabelForm.tsx            # Create/Update form
│   └── LabelList.tsx            # Labels DataGrid
├── hooks/
│   └── useGmailLabels.ts        # TanStack Query hooks
├── pages/
│   └── Dashboard.tsx            # Main dashboard
├── routes/
│   └── AppRoutes.tsx            # React Router configuration
├── App.tsx                      # Root component
└── main.tsx                     # Entry point
```

## 🎨 UI Features

### Dashboard
- Beautiful gradient header with icons
- Two main sections:
  - **Labels List** - DataGrid with clickable rows
  - **Create/Edit Form** - Dynamic form based on selection

### Label Details Page
- Displays Label ID (monospace font)
- Displays Label Name (gradient chip)
- Shows Status (Active badge)
- Back to Dashboard button
- Edit Label button

### Notifications
- Success: Create, Update, Delete operations
- Error: Failed operations
- Position: Top-right corner
- Auto-hide: 3 seconds

## 🔌 API Integration

The frontend connects to the following backend endpoints:

```typescript
GET    /api/labels          # Fetch all labels
POST   /api/labels/create   # Create new label
PUT    /api/labels/update   # Update label
DELETE /api/labels/delete/:id # Delete label
```

## 📱 Responsive Features

- Latest created labels appear at the top
- Forms clear automatically after submission
- Real-time updates with TanStack Query
- Smooth animations and transitions
- Hover effects on interactive elements

## 🧪 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## 🔧 Configuration Files

- `vite.config.ts` - Vite configuration
- `tsconfig.json` - TypeScript configuration
- `eslint.config.js` - ESLint rules
- `package.json` - Dependencies and scripts

## 📝 Challenge Requirements Compliance

✅ **All Required Dependencies**
- Material UI with DataGrid
- TanStack Query for state management
- React Router v7 for routing
- React Hook Form for forms

✅ **All Required Features**
- List labels in DataGrid
- Create new label
- Update existing label
- Delete label
- Display label details on click

## 🐛 Troubleshooting

### Common Issues

**Port already in use:**
- Vite will automatically use next available port

**API not responding:**
- Ensure backend is running
- Check API URL in `gmailApi.ts`
- Verify CORS settings in backend

**Dependencies error:**
- Delete `node_modules` and run `npm install` again

**Build errors:**
- Run `npm run build` to check TypeScript errors

## 🎯 Key Implementation Details

### State Management
- Uses TanStack Query for server state
- Automatic cache invalidation after mutations
- Optimistic updates for better UX

### Form Handling
- React Hook Form with validation
- Controlled inputs with real-time updates
- Dynamic form based on create/edit mode

### Routing
- React Router v7 with dynamic routes
- Label details at `/label/:id`
- Dashboard at `/`

### Styling
- Material UI components
- Custom gradient themes
- Smooth animations with CSS transitions

## 🚀 Production Build

```bash
npm run build
```

Build output will be in the `dist` folder.

To preview the production build:
```bash
npm run preview
```

## 📦 Project Transfer

See [PROJECT_TRANSFER_GUIDE.md](PROJECT_TRANSFER_GUIDE.md) for detailed instructions on transferring this project to another machine.

## 📄 License

This project was created as part of the gPanel coding challenge.

---

Built with ❤️ using React, TypeScript, and Material UI
