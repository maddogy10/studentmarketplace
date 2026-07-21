# WildMarket

A full-stack peer-to-peer marketplace application where users can create, browse, and manage listings. WildMarket provides a seamless marketplace experience with user authentication, listing management, image uploads, and a responsive user interface.

## 🚀 Live Demo

[WildMarket](https://wildmarket-b9031.web.app/)

## 📌 Overview

WildMarket is a full-stack marketplace platform designed to allow users to buy and sell items through an intuitive web application. Users can create accounts, authenticate securely, create listings with images and descriptions, browse available products, and manage their marketplace activity.

The application was built with a modern full-stack architecture, separating the React frontend from a Node.js/Express backend API. Data is stored in a MySQL database hosted on AWS RDS and Supabase, while authentication is handled through Firebase.

## ✨ Features

### User Authentication

* Secure user registration and login
* Firebase Authentication integration
* Protected routes for authenticated users
* User-specific listing management

### Marketplace Listings

* Create new marketplace listings
* Add titles, descriptions, categories, conditions, prices, and locations
* Browse available listings
* View detailed listing pages
* Edit and delete user-owned listings

### Image Management

* Upload images for listings
* Store and retrieve listing images
* Manage multiple images per listing

### User Experience

* Responsive React interface
* Client-side routing
* Dynamic listing displays
* Drag-and-drop image organization
* Clean marketplace browsing experience

## 🛠️ Tech Stack

### Frontend

* React.js
* JavaScript
* HTML/CSS
* React Router
* Vite

### Backend

* Node.js
* Express.js
* RESTful API architecture

### Database & Storage

* MySQL
* Amazon RDS
* Supabase Storage

### Authentication

* Firebase Authentication
* Firebase Admin SDK

### Deployment

* Firebase Hosting (Frontend)
* Render (Backend)

## 🏗️ Architecture

WildMarket follows a client-server architecture:

```
                    User
                     |
                     v
          Firebase Hosting (React)
                     |
                     v
          Render (Express API)
                     |
                     v
              AWS RDS MySQL
```

The frontend communicates with the backend through REST API endpoints. The backend handles business logic, authentication verification, and database operations.

## 📂 Project Structure

```
WildMarket/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── contexts/
│   │   └── services/
│   ├── public/
│   └── package.json
│
└── backend/
    ├── src/
    │   ├── controllers/
    │   ├── routes/
    │   ├── middleware/
    │   └── database/
    ├── package.json
    └── server.js
```


## 🧠 Technical Highlights

* Designed and implemented a complete full-stack application from frontend to database
* Built RESTful API endpoints using Express.js
* Integrated Firebase Authentication with backend authorization
* Connected a cloud-hosted MySQL database using AWS RDS
* Implemented secure environment variable management
* Deployed and configured production frontend and backend environments

## 🔮 Future Improvements

Potential future additions:

* User ratings and reviews
* Messaging between buyers and sellers
* Payment integration
* Improved recommendation system
* Marketplace notifications

## 📄 License

This project is for educational and portfolio purposes, All Rights Reserved.
