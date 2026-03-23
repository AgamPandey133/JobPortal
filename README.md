# JobPortal

A full-stack Job Portal web application built with the MERN stack (MongoDB, Express.js, React, Node.js).

## Features
- **User Authentication**: Secure login and registration using JWT and bcrypt.
- **Job Listings**: View, search, and apply for jobs.
- **Employer Dashboard**: Post and manage job listings.
- **File Uploads**: Resume and profile picture uploads handled with Multer and Cloudinary.
- **Responsive UI**: Built with React, Tailwind CSS, Radix UI components, and Framer Motion.
- **State Management**: Redux Toolkit integrated with Redux Persist for state persistence.

## Technologies Used

### Backend:
- Node.js & Express.js
- MongoDB & Mongoose
- JSON Web Token (JWT) for authentication
- Multer & Cloudinary for file/media storage
- bcryptjs for password hashing

### Frontend:
- React (Vite)
- Tailwind CSS & Radix UI primitives
- Redux Toolkit & React-Redux
- React Router DOM
- Framer Motion & Embla Carousel

## Installation & Setup

To run this project locally, clone the repository and install dependencies for both the frontend and backend.

### 1. Clone the repository
```bash
git clone https://github.com/AgamPandey133/JobPortal.git
cd JobPortal
```

### 2. Environment Variables Setup
Create a `.env` file in the `backend` directory and add the following variables:
```env
PORT=8000
MONGO_URI=your_mongodb_connection_string
SECRET_KEY=your_jwt_secret_key
CLOUD_NAME=your_cloudinary_cloud_name
API_KEY=your_cloudinary_api_key
API_SECRET=your_cloudinary_api_secret
```

#### Prerequisite Services:
- **MongoDB Atlas**:
  1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
  2. Create a new cluster and set up a database user with a password.
  3. Get your connection string, replace `<username>` and `<password>`, and assign it to `MONGO_URI`.
- **Cloudinary**:
  1. Create a free account at [Cloudinary](https://cloudinary.com/).
  2. Go to your Dashboard and find your Account Details.
  3. Copy your **Cloud Name**, **API Key**, and **API Secret**, and assign them to `CLOUD_NAME`, `API_KEY`, and `API_SECRET`.
- **JWT Secret**:
  Set `SECRET_KEY` to any strong, random string (e.g., generate one using `require('crypto').randomBytes(64).toString('hex')` in Node.js, or use any strong password).

### 3. Backend Setup
Navigate into the backend directory and install dependencies:
```bash
cd backend
npm install
```
Start the Node server:
```bash
npm run dev
```

### 3. Frontend Setup
Open a new terminal, navigate to the frontend directory, and install dependencies:
```bash
cd frontend
npm install
```
Start the React development server:
```bash
npm run dev
```

## Contributing
Contributions, issues, and feature requests are welcome!

## License
This project is open-source and available under the MIT License.
