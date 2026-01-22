# Tic-Tac-Toe Game with User Accounts

A React-based tic-tac-toe game featuring user authentication, game statistics tracking, and player vs. computer gameplay.

## Features

- **User Authentication**: Registration, login, and logout functionality
- **Game Statistics**: Track wins and losses for each user
- **Secure Backend**: JWT-based authentication with bcrypt password hashing
- **AI Opponent**: Medium-difficulty computer opponent
- **Responsive Design**: Clean, minimal UI that works on all devices

## Prerequisites

- Node.js (v14 or higher)
- MySQL database server
- npm or yarn package manager

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Database Setup

1. Start your MySQL server
2. Create the database and tables by running the SQL script:

```bash
mysql -u root -p < database_setup.sql
```

Or manually execute the SQL commands in `database_setup.sql` in your MySQL client.

### 3. Configure Database Connection

Update the database connection settings in `backend/userAuth.js`:

```javascript
const db = mysql.createConnection({
    host: 'localhost',
    user: 'your_mysql_username',
    password: 'your_mysql_password',
    database: 'tic_tac_toe'
});
```

### 4. Configure JWT Secret

Replace the JWT secret in `backend/userAuth.js` with a secure secret key:

```javascript
const token = jwt.sign(
    { id: user.id, username: user.username, email: user.email },
    'your_secure_jwt_secret_key', // Replace this
    { expiresIn: '1h' }
);
```

## Running the Application

### Development Mode

To run both frontend and backend simultaneously:

```bash
npm run dev:full
```

Or run them separately:

**Backend only:**
```bash
npm run server
```

**Frontend only:**
```bash
npm run dev
```

### Production Build

```bash
npm run build
npm run preview
```

## API Endpoints

### Authentication
- `POST /api/register` - User registration
- `POST /api/login` - User login
- `POST /api/logout` - User logout

### Game Statistics
- `POST /api/update-stats` - Update game statistics (requires authentication)
- `GET /api/stats/:userId` - Get user statistics (requires authentication)

## Project Structure

```
├── backend/
│   ├── server.js          # Express server setup
│   └── userAuth.js        # Authentication routes and logic
├── src/
│   ├── components/
│   │   ├── App.jsx        # Main application component
│   │   ├── GameBoard.jsx  # Game board component
│   │   ├── GameStatus.jsx # Game status and statistics display
│   │   ├── UserLogin.jsx  # Login form component
│   │   ├── UserRegistration.jsx # Registration form component
│   │   └── UserProfile.jsx # User profile and statistics
│   ├── utils/
│   │   ├── gameLogic.js   # Game logic utilities
│   │   └── aiLogic.js     # AI opponent logic
│   └── styles/            # CSS stylesheets
├── database_setup.sql     # Database schema
└── ARCHITECTURE.md        # Detailed architecture documentation
```

## Security Features

- Password hashing using bcrypt
- JWT-based session management
- Protected API routes
- CORS configuration
- Input validation and sanitization

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.