# 🌊 Dayflow - Human Resource Management System

**Every workday, perfectly aligned.**

A comprehensive HRMS built with the MERN stack (MySQL, Express.js, React.js, Node.js) to digitize and streamline core HR operations.

## 🚀 Features

### 🔐 Authentication & Authorization
- Secure user registration and login
- Role-based access control (Admin/HR vs Employee)
- JWT-based authentication
- Email verification system

### 👥 Employee Management
- Complete employee profile management
- Personal and job details tracking
- Document management
- Manager-subordinate relationships

### ⏰ Attendance Tracking
- Daily check-in/check-out functionality
- Weekly and monthly attendance views
- Multiple status types (Present, Absent, Half-day, Leave)
- Attendance approval workflows

### 🏖️ Leave Management
- Multiple leave types (Paid, Sick, Unpaid, Maternity, etc.)
- Leave request submission and approval
- Leave balance tracking
- Supporting document uploads

### 💰 Payroll Management
- Comprehensive salary structure management
- Automatic gross/net salary calculations
- Deduction management (PF, ESI, Tax)
- Payroll processing workflows

### 📊 Dashboard & Analytics
- Role-specific dashboards
- Real-time statistics and insights
- Recent activity tracking
- Quick action shortcuts

## 🛠️ Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MySQL** - Relational database
- **Sequelize** - ORM for database operations
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **Multer** - File upload handling
- **Nodemailer** - Email functionality

### Frontend
- **React.js** - UI library
- **React Router** - Client-side routing
- **Styled Components** - CSS-in-JS styling
- **React Hook Form** - Form handling
- **Yup** - Form validation
- **Axios** - HTTP client
- **React Toastify** - Notifications
- **Lucide React** - Icons

## 📁 Project Structure

```
dayflow-hrms/
├── server/                 # Backend API
│   ├── config/            # Database configuration
│   ├── controllers/       # Route controllers
│   ├── middleware/        # Custom middleware
│   ├── models/           # Database models
│   ├── routes/           # API routes
│   ├── utils/            # Utility functions
│   └── server.js         # Server entry point
├── client/               # Frontend React app
│   ├── public/          # Static files
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── context/     # React context
│   │   ├── pages/       # Page components
│   │   ├── services/    # API services
│   │   └── App.js       # App entry point
│   └── package.json
├── package.json         # Root package.json
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MySQL (v8 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd dayflow-hrms
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Set up environment variables**
   
   **Server (.env)**
   ```bash
   cp server/.env.example server/.env
   ```
   
   **Client (.env)**
   ```bash
   cp client/.env.example client/.env
   ```

4. **Configure database**
   - Create a MySQL database
   - Update database credentials in `server/.env`

5. **Start the application**
   ```bash
   npm run dev
   ```

   This will start both the server (port 5000) and client (port 3000) concurrently.

## 🔧 Environment Variables

### Server Environment Variables
```env
# Database Configuration
DB_HOST=localhost
DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_NAME=dayflow_hrms
DB_PORT=3306

# JWT Configuration
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=7d

# Server Configuration
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:3000

# Email Configuration (Optional)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

### Client Environment Variables
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_APP_NAME=Dayflow HRMS
```

## 👥 User Roles

### Employee
- View personal dashboard
- Manage personal profile
- Track attendance (check-in/out)
- Submit leave requests
- View payroll information

### Admin/HR
- Manage all employees
- Approve/reject leave requests
- Manage attendance records
- Process payroll
- Generate reports
- System administration

## 🔐 Default Credentials

For testing purposes, you can use these demo credentials:

**Admin Account:**
- Email: admin@dayflow.com
- Password: admin123

**Employee Account:**
- Email: employee@dayflow.com
- Password: employee123

## 📱 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new employee (Admin only)
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/change-password` - Change password

### Employee Management
- `GET /api/employees` - Get all employees (Admin)
- `GET /api/employees/:id` - Get employee by ID
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee (Admin)

### Attendance
- `POST /api/attendance/checkin` - Check in
- `POST /api/attendance/checkout` - Check out
- `GET /api/attendance` - Get attendance records
- `PUT /api/attendance/:id` - Update attendance (Admin)

### Leave Management
- `POST /api/leave/request` - Submit leave request
- `GET /api/leave` - Get leave requests
- `PUT /api/leave/:id/approve` - Approve leave (Admin)
- `PUT /api/leave/:id/reject` - Reject leave (Admin)

## 🧪 Testing

```bash
# Run server tests
cd server && npm test

# Run client tests
cd client && npm test
```

## 🚀 Deployment

### Production Build
```bash
npm run build
```

### Environment Setup
1. Set `NODE_ENV=production` in server environment
2. Configure production database
3. Set up proper CORS origins
4. Configure email service
5. Set secure JWT secrets

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## 🎯 Roadmap

- [ ] Mobile application
- [ ] Advanced reporting and analytics
- [ ] Integration with external HR tools
- [ ] Multi-language support
- [ ] Advanced workflow automation
- [ ] Performance management module
- [ ] Training and development tracking

---

**Built with ❤️ by the Dayflow Team**

