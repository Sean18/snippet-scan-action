# Tic-Tac-Toe Game Architecture

## Project Overview
A React-based tic-tac-toe game with Vite build tool, featuring player vs. computer gameplay with medium-difficulty AI.

## Technology Stack
- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: CSS3 (clean, minimal design)
- **Language**: JavaScript (ES6+)

## Component Architecture

```
App
├── GameBoard
│   └── Square (x9)
├── GameStatus
└── GameControls
    └── ResetButton
```

## Component Specifications

### App Component
- **Purpose**: Main container and game state management
- **State**:
  - `board`: Array of 9 elements (null, 'X', or 'O')
  - `isPlayerTurn`: Boolean for turn management
  - `gameStatus`: 'playing', 'playerWin', 'computerWin', 'draw'
  - `winner`: null, 'player', 'computer', or 'draw'

### GameBoard Component
- **Purpose**: Renders 3x3 grid of squares
- **Props**: `board`, `onSquareClick`, `gameActive`
- **Layout**: CSS Grid (3x3)

### Square Component
- **Purpose**: Individual clickable cell
- **Props**: `value`, `onClick`, `disabled`
- **States**: Empty, X, O

### GameStatus Component
- **Purpose**: Display current game state
- **Shows**: Current turn, winner, or draw message

### GameControls Component
- **Purpose**: Game control buttons
- **Contains**: Reset button

## Game Logic

### Win Detection
```javascript
const winPatterns = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
  [0, 4, 8], [2, 4, 6]             // Diagonals
];
```

### AI Strategy (Medium Difficulty)
1. **Win**: If AI can win in one move, take it
2. **Block**: If player can win in one move, block it
3. **Center**: Take center square if available
4. **Corner**: Take any available corner
5. **Random**: Take any remaining square

## File Structure
```
src/
├── components/
│   ├── App.jsx
│   ├── GameBoard.jsx
│   ├── Square.jsx
│   ├── GameStatus.jsx
│   └── GameControls.jsx
├── utils/
│   ├── gameLogic.js
│   └── aiLogic.js
├── styles/
│   ├── App.css
│   ├── GameBoard.css
│   └── Square.css
└── main.jsx
```

## State Flow

```mermaid
graph TD
    A[Game Start] --> B[Player Turn]
    B --> C{Valid Move?}
    C -->|Yes| D[Update Board]
    C -->|No| B
    D --> E{Check Win/Draw}
    E -->|Continue| F[Computer Turn]
    E -->|Game Over| G[Show Result]
    F --> H[AI Calculates Move]
    H --> I[Update Board]
    I --> J{Check Win/Draw}
    J -->|Continue| B
    J -->|Game Over| G
    G --> K[Reset Option]
    K --> A
```

## AI Decision Tree

```mermaid
graph TD
    A[AI Turn] --> B{Can Win?}
    B -->|Yes| C[Make Winning Move]
    B -->|No| D{Player Can Win?}
    D -->|Yes| E[Block Player]
    D -->|No| F{Center Available?}
    F -->|Yes| G[Take Center]
    F -->|No| H{Corner Available?}
    H -->|Yes| I[Take Corner]
    H -->|No| J[Take Any Square]
```

## Styling Guidelines

### Design Principles
- Clean, minimal aesthetic
- Clear visual hierarchy
- Responsive design
- Accessible color contrast

### Color Scheme
- Background: Light gray (#f5f5f5)
- Grid lines: Dark gray (#333)
- X symbol: Blue (#007bff)
- O symbol: Red (#dc3545)
- Text: Dark gray (#333)

### Layout
- Centered game board
- Fixed square sizes with responsive scaling
- Clear spacing between elements
- Simple typography

## Development Phases

1. **Setup & Structure**: Vite project, basic components
2. **Core Logic**: Game rules, win detection
3. **AI Implementation**: Medium difficulty algorithm
4. **UI Polish**: Styling, animations, responsiveness
5. **Testing**: Game flow, edge cases, AI behavior

## Performance Considerations
- Minimal re-renders with proper React keys
- Efficient AI calculations (O(1) for most moves)
- CSS-only animations for smooth interactions
- Lightweight bundle size with Vite optimization

## User Account Features

### Database Schema

#### Users Table
```sql
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### Game Statistics Table
```sql
CREATE TABLE game_statistics (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    games_won INT DEFAULT 0,
    games_lost INT DEFAULT 0,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### API Endpoints

#### Authentication Endpoints
- `POST /api/register` - User registration
  - Body: `{ username, email, password }`
  - Response: `{ message: "User registered successfully" }`

- `POST /api/login` - User login
  - Body: `{ email, password }`
  - Response: `{ message: "Login successful", token: "jwt_token" }`

- `POST /api/logout` - User logout
  - Response: `{ message: "Logout successful" }`

#### Statistics Endpoints
- `POST /api/update-stats` - Update game statistics (Protected)
  - Headers: `Authorization: jwt_token`
  - Body: `{ userId, gamesWon, gamesLost }`
  - Response: `{ message: "Game statistics updated successfully" }`

- `GET /api/stats/:userId` - Get user statistics (Protected)
  - Headers: `Authorization: jwt_token`
  - Response: `{ statistics: { games_won, games_lost } }`

### New Components

#### UserRegistration Component
- Form for user registration with username, email, and password fields
- Handles form submission and API calls

#### UserLogin Component
- Form for user login with email and password fields
- Stores JWT token in localStorage upon successful login

#### UserProfile Component
- Displays user information and game statistics
- Fetches and displays user-specific data

### Updated Components

#### GameStatus Component
- Enhanced to display user-specific game statistics
- Fetches statistics from API when user is logged in
- Shows games won and lost for the current user

### Security Features
- Password hashing using bcrypt
- JWT-based authentication
- Protected API routes with token verification
- CORS configuration for secure cross-origin requests

### Development Setup
1. Install dependencies: `npm install`
2. Set up MySQL database using `database_setup.sql`
3. Start backend server: `npm run server`
4. Start frontend development server: `npm run dev`
5. Or run both simultaneously: `npm run dev:full`