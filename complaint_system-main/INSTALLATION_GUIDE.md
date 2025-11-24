# Quick Installation Guide

## Prerequisites
- **Node.js** v14+ ([Download](https://nodejs.org/))
- **MySQL** v5.7+ ([Download](https://dev.mysql.com/downloads/))

## Installation Steps

### 1. Install Node.js Dependencies
```bash
npm install
```

### 2. Setup MySQL Database

**Option A: Using MySQL Command Line**
```bash
mysql -u root -p < database.sql
```

**Option B: Using MySQL Workbench**
1. Open MySQL Workbench
2. Connect to your MySQL server
3. Open the `database.sql` file
4. Execute the script

### 3. Configure Database Connection

Edit `.env` file:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password_here
DB_NAME=complaint_management_system
JWT_SECRET=change-this-to-secure-random-string
PORT=3000
```

### 4. Create Upload Directory
```bash
mkdir -p public/images
```

### 5. Start the Application

**Production Mode:**
```bash
npm start
```

**Development Mode (with auto-reload):**
```bash
npm run dev
```

### 6. Access the Application

Open browser: **http://localhost:3000**

## Default Login Credentials

### Admin Access
- Email: `admin@complaint.com`
- Password: `admin123`

### Student Access (Demo)
- Email: `student@complaint.com`
- Password: `student123`

## Quick Test

1. Login as **student** → Submit a new complaint
2. Logout
3. Login as **admin** → View and update complaint status
4. Logout
5. Login as **student** → View updated complaint with admin remarks

## Common Issues

**MySQL Connection Failed**
- Check MySQL is running: `mysql -u root -p`
- Verify credentials in `.env` file
- Ensure database exists: `SHOW DATABASES;`

**Port 3000 Already in Use**
- Change PORT in `.env` to another port (e.g., 3001)

**Images Not Uploading**
- Ensure `public/images/` directory exists
- Check directory has write permissions

**Token Expired Error**
- Clear browser localStorage and login again

## Need Help?

Check the full **README.md** for detailed documentation.
