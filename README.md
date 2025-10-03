# Garg Consultant - Fullstack Business Website

A comprehensive fullstack business website for Mr. Deepak Garg, a financial consultant. Built with React (Vite + Tailwind + Framer Motion) for the frontend and Node.js (Express + MongoDB) for the backend.

## 🚀 Features

- ✅ **Professional Website UI** with animations
- ✅ **Services Section** displaying financial consulting services
- ✅ **User Authentication** (JWT-based login/signup)
- ✅ **Appointment Booking** with time scheduling
- ✅ **Client Records Database** management
- ✅ **Service Rates Section** with pricing
- ✅ **Email Invitations** via Nodemailer
- ✅ **Admin Dashboard** to manage clients & appointments

## 🛠 Tech Stack

### Frontend
- **React** (Vite)
- **Tailwind CSS**
- **Framer Motion** (animations)
- **React Router**
- **Axios**
- **React Hook Form** + **React Datepicker**

### Backend
- **Node.js** + **Express**
- **MongoDB** (Mongoose)
- **JWT Authentication**
- **Bcrypt** (password hashing)
- **Nodemailer** (Email Invitations)
- **CORS** & **Dotenv**

### Dev Tools
- **Concurrently** (run frontend + backend together)
- **Nodemon** (auto restart backend)

## 📁 Project Structure

```
garg-consultant/
├── frontend/                 # React + Vite frontend
│   ├── public/              # Static assets (logo, card image)
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/          # Pages (Home, Dashboard, Bookings, etc.)
│   │   ├── api/            # API wrappers (axios)
│   │   ├── App.jsx         # Main app routes
│   │   └── main.jsx        # Entry point
│   ├── index.html
│   └── package.json
│
├── backend/                 # Node + Express backend
│   ├── src/
│   │   ├── config/         # DB connection
│   │   ├── models/         # MongoDB schemas
│   │   ├── routes/         # API routes
│   │   └── utils/          # Mailer util
│   ├── .env.example        # Example env variables
│   └── package.json
│
├── .gitignore
├── README.md
└── package.json            # Root (runs frontend + backend together)
```

## 🏁 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd garg-consultant
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Set up environment variables**

   Copy the backend `.env.example` to `.env` and fill in your values:
   ```bash
   cd backend
   cp .env.example .env
   ```

   Edit `.env` with your MongoDB URI, JWT secret, and email credentials:
   ```
   DB_URI=mongodb+srv://username:password@cluster.mongodb.net/garg-consultant
   JWT_SECRET=your_jwt_secret_key_here
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_email_password
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   PORT=5000
   ```

4. **Start the application**
   ```bash
   cd ..
   npm start
   ```

   This will start both frontend (http://localhost:5173) and backend (http://localhost:5000) servers concurrently.

### Alternative: Run separately

**Backend:**
```bash
cd backend
npm install
npm run dev
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

## 🔐 Authentication

- **Admin User**: Create a user with `role: 'admin'` in the database
- **Client User**: Default role for regular users

## 📧 Email Configuration

Configure your email settings in `backend/.env` for appointment notifications.

## 🎨 Customization

- **Styling**: Modify Tailwind classes in components
- **Services**: Update rates in the admin dashboard
- **Content**: Edit text and information in components/pages

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

---

**Built with ❤️ for Mr. Deepak Garg**
