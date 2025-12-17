# Marketing E-Portal

A full-stack web application for managing marketing campaigns with personalized user dashboards and admin controls.

## Features

- **User Authentication**: Secure login and registration system
- **Role-Based Access**: Separate dashboards for regular users and administrators
- **Personalized User Dashboard**: Users can view marketing campaigns tailored to them
- **Admin Dashboard**: Complete control over marketing ads with CRUD operations
- **Campaign Management**: Create, edit, delete, and manage marketing campaigns
- **Analytics**: Track clicks and impressions for each campaign
- **Modern UI**: Beautiful, responsive design with gradient themes

## Tech Stack

### Frontend
- React 18
- React Router DOM
- Axios
- React Icons
- CSS3 with modern styling

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcryptjs for password hashing

## Project Structure

```
newproject/
├── backend/
│   ├── middleware/
│   │   └── auth.js          # Authentication middleware
│   ├── models/
│   │   ├── User.js          # User model
│   │   └── Ad.js            # Marketing ad model
│   ├── routes/
│   │   ├── auth.js          # Authentication routes
│   │   ├── users.js         # User routes
│   │   ├── admin.js         # Admin routes
│   │   └── ads.js           # Ad management routes
│   ├── server.js            # Express server
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   └── PrivateRoute.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── UserDashboard.js
│   │   │   └── AdminDashboard.js
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```bash
cp .env.example .env
```

4. Update the `.env` file with your MongoDB connection string and JWT secret:
```
MONGODB_URI=mongodb://localhost:27017/marketing_eportal
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
PORT=5000
```

5. Start the backend server:
```bash
npm start
# or for development with auto-reload:
npm run dev
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## Usage

### Creating an Account

1. Navigate to the registration page
2. Fill in your details:
   - Full Name
   - Email Address
   - Password (minimum 6 characters)
   - Account Type (User or Admin)
3. Click "Register"

### User Dashboard

- View personalized marketing campaigns
- See your profile information
- Click on campaigns to track engagement
- View campaign statistics (clicks and impressions)

### Admin Dashboard

- View dashboard statistics (total users, admins, accounts, active campaigns)
- Create new marketing campaigns:
  - Title and Description
  - Image URL
  - Target URL
  - Start and End Dates
  - Status (Active/Inactive/Pending)
  - Category and Priority
- Edit existing campaigns
- Delete campaigns
- Toggle campaign status (activate/deactivate)
- View campaign analytics (clicks and impressions)

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Users
- `GET /api/users/profile` - Get user profile (protected)
- `PUT /api/users/profile` - Update user profile (protected)

### Admin
- `GET /api/admin/users` - Get all users (admin only)
- `GET /api/admin/users/:id` - Get user by ID (admin only)
- `PUT /api/admin/users/:id` - Update user (admin only)
- `DELETE /api/admin/users/:id` - Delete user (admin only)
- `GET /api/admin/stats` - Get dashboard statistics (admin only)

### Ads
- `GET /api/ads` - Get all active ads (public)
- `GET /api/ads/:id` - Get ad by ID (public)
- `GET /api/ads/admin/all` - Get all ads including inactive (admin only)
- `POST /api/ads` - Create new ad (admin only)
- `PUT /api/ads/:id` - Update ad (admin only)
- `DELETE /api/ads/:id` - Delete ad (admin only)
- `POST /api/ads/:id/click` - Track ad click (public)
- `POST /api/ads/:id/impression` - Track ad impression (public)

## Security Features

- Password hashing with bcryptjs
- JWT token-based authentication
- Protected routes with middleware
- Role-based access control (RBAC)
- Input validation

## Development

### Running in Development Mode

Backend (with nodemon for auto-reload):
```bash
cd backend
npm run dev
```

Frontend (with hot-reload):
```bash
cd frontend
npm start
```

## Production Deployment

1. Set environment variables in production
2. Use a strong JWT_SECRET
3. Configure MongoDB connection string for production
4. Build the frontend:
```bash
cd frontend
npm run build
```
5. Serve the built files using a static file server or integrate with your backend

## License

ISC

## Author

Marketing E-Portal Development Team



