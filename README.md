# Complaint Management System

A complete web-based complaint management system built with Node.js, Express, MySQL, and Bootstrap.

## Features

### Student Features
- User registration and login
- Submit complaints with category, priority, and image attachment
- View all submitted complaints
- Track complaint status (Pending, In Progress, Resolved)
- View admin remarks and resolution notes
- Filter complaints by status

### Admin Features
- Secure admin login
- View all complaints from students
- Filter complaints by status, category, and priority
- Update complaint status
- Add remarks and resolution notes
- Track complaint history

## Technology Stack

- **Backend**: Node.js, Express.js
- **Database**: MySQL
- **Frontend**: HTML5, CSS3, JavaScript, Bootstrap 5
- **Authentication**: JWT (JSON Web Tokens)
- **Password Security**: bcrypt
- **File Upload**: Multer

## Project Structure

```
project/
├── app.js                          # Main application entry point
├── package.json                    # Dependencies and scripts
├── database.sql                    # Database schema and setup
├── .env                           # Environment variables
├── config/
│   └── db.js                      # Database connection configuration
├── models/
│   ├── User.js                    # User model
│   ├── Complaint.js               # Complaint model
│   └── ComplaintHistory.js        # Complaint history model
├── controllers/
│   ├── authController.js          # Authentication logic
│   └── complaintController.js     # Complaint management logic
├── routes/
│   ├── authRoutes.js              # Authentication routes
│   └── complaintRoutes.js         # Complaint routes
├── middleware/
│   └── auth.js                    # Authentication middleware
├── public/
│   ├── css/
│   │   └── styles.css             # Custom styles
│   ├── js/
│   │   └── main.js                # Utility functions
│   └── images/                    # Uploaded images
└── views/
    ├── login.html                 # Login page
    ├── register.html              # Registration page
    ├── student-dashboard.html     # Student dashboard
    ├── new-complaint.html         # New complaint form
    ├── complaint-details.html     # Complaint details (student)
    ├── admin-dashboard.html       # Admin dashboard
    └── admin-complaint-details.html # Complaint details (admin)
```

## Installation Instructions

### Prerequisites
- Node.js (v14 or higher)
- MySQL (v5.7 or higher)
- npm (comes with Node.js)

### Step 1: Clone or Extract the Project
```bash
cd project
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Setup MySQL Database

1. Start MySQL server
2. Login to MySQL:
```bash
mysql -u root -p
```

3. Run the database setup script:
```bash
mysql -u root -p < database.sql
```

Or manually:
- Open MySQL Workbench or command line
- Copy and paste the contents of `database.sql`
- Execute the SQL script

### Step 4: Configure Environment Variables

Edit the `.env` file and update the database credentials:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=complaint_management_system
JWT_SECRET=your-secret-key-change-in-production
PORT=3000
```

**Important**: Change `JWT_SECRET` to a strong random string in production!

### Step 5: Create Upload Directory
```bash
mkdir -p public/images
```

### Step 6: Start the Application
```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

### Step 7: Access the Application

Open your browser and navigate to:
```
http://localhost:3000
```

## Default Login Credentials

### Admin Account
- **Email**: admin@complaint.com
- **Password**: admin123

### Sample Student Account
- **Email**: student@complaint.com
- **Password**: student123

**Note**: The password hashes in the SQL file are for demonstration. In production, you should create secure passwords and hash them properly.

## Database Schema

### Users Table
- id (Primary Key)
- name
- email (Unique)
- password_hash
- role (student/admin)
- created_at

### Complaints Table
- id (Primary Key)
- student_id (Foreign Key)
- category
- title
- description
- priority (low/medium/high/critical)
- status (pending/in_progress/resolved)
- admin_remark
- image_path
- created_at
- updated_at

### Complaint History Table
- id (Primary Key)
- complaint_id (Foreign Key)
- old_status
- new_status
- changed_by (Foreign Key)
- changed_at

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new student
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile
- `POST /api/auth/change-password` - Change password

### Complaints (Student)
- `POST /api/complaints` - Submit new complaint
- `GET /api/complaints/my` - Get student's complaints
- `GET /api/complaints/:id` - Get complaint details
- `PUT /api/complaints/:id` - Update complaint
- `DELETE /api/complaints/:id` - Delete complaint

### Complaints (Admin)
- `GET /api/complaints` - Get all complaints
- `PUT /api/complaints/:id/status` - Update complaint status

### Utilities
- `GET /api/categories` - Get all categories

## Features in Detail

### Security
- Password hashing with bcrypt (10 rounds)
- JWT-based authentication
- Role-based access control
- Protected API endpoints
- SQL injection prevention (parameterized queries)

### File Upload
- Image upload support for complaints
- File size limit: 5MB
- Allowed formats: JPG, JPEG, PNG, GIF
- Files stored in `public/images/`

### User Experience
- Modern, responsive Bootstrap UI
- Real-time form validation
- Loading indicators
- Success/error notifications
- Filter and search functionality
- Status tracking with history

## Development

### Running in Development Mode
```bash
npm run dev
```

This uses nodemon for auto-restart on file changes.

### Building for Production
```bash
npm run build
```

## Troubleshooting

### Database Connection Issues
- Verify MySQL is running
- Check database credentials in `.env`
- Ensure the database exists
- Check MySQL user permissions

### Port Already in Use
Change the PORT in `.env` file:
```env
PORT=3001
```

### Image Upload Issues
- Ensure `public/images/` directory exists
- Check directory permissions (should be writable)
- Verify file size is under 5MB

### JWT Token Issues
- Clear browser localStorage
- Re-login to get a new token
- Ensure JWT_SECRET is set in `.env`

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License
This project is for educational purposes.

## Support
For issues or questions, please contact the system administrator.
