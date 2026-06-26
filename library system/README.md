# LibraryShop - E-Commerce Application

A complete full-stack MERN e-commerce application with modern glassmorphism UI, featuring user authentication, product catalog, shopping cart, and order management.

## Features

### Frontend (React + Vite)
- ✨ Modern glassmorphism design
- 🔐 JWT-based authentication with localStorage
- 🛍️ Product listing with search and filters
- 📦 Shopping cart with persistent storage
- 🛒 Checkout process
- 📋 Order history and tracking
- 👤 User profile management
- 📱 Fully responsive design
- ⚡ Fast development with Vite
- 🎨 Beautiful gradient UI

### Backend (Express + MongoDB)
- 🔑 JWT authentication
- 📚 RESTful API endpoints
- 🛡️ Password hashing with bcryptjs
- 📦 Product management
- 🛒 Order management
- 🗄️ MongoDB integration
- ⚙️ Environment configuration

## Project Structure

```
library system/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── routes/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── backend/
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   ├── server.js
│   ├── seed.js
│   └── package.json
└── README.md
```

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

## Getting Started

### 1. Backend Setup

```bash
cd backend

# Copy environment variables
cp .env.example .env

# Install dependencies
npm install

# Seed the database with sample products
npm run seed

# Start the development server
npm run dev
```

The backend will run on `http://localhost:5000`

### 2. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will run on `http://localhost:5173`

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/library-system
JWT_SECRET=your_jwt_secret_here
```

## API Endpoints

### Authentication
- `POST /api/auth/logi` - Login
- `POST /api/auth/register` - Register

### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/:id` - Get product by ID

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/user/:userId` - Get user orders
- `GET /api/orders/:orderId` - Get order details
- `PATCH /api/orders/:orderId/status` - Update order status

## Default Test Credentials

After seeding, you can register a new account or use the seeded products to test the application.

## Key Features in Action

### Shopping Flow
1. Browse products with filters and search
2. View product details
3. Add to cart
4. Manage cart items
5. Checkout with shipping address
6. View order confirmation
7. Track orders in order history

### Authentication
- Sign up with email and password
- Login with credentials
- Remember me option
- JWT token stored in localStorage
- Auto-logout on token expiration

## Technologies Used

### Frontend
- React 18
- Vite
- React Router v6
- Axios
- CSS3 (Glassmorphism design)

### Backend
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- CORS

## Styling

The application features a modern glassmorphism design with:
- Gradient backgrounds
- Frosted glass cards
- Smooth transitions
- Responsive layout
- Dark theme

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- Payment gateway integration (Stripe, PayPal)
- Product reviews and ratings
- Wishlist feature
- Admin dashboard
- Email notifications
- Advanced order tracking
- Inventory management
- Product recommendations

## Troubleshooting

### MongoDB Connection Error
Ensure MongoDB is running:
```bash
# macOS with Homebrew
brew services start mongodb-community

# Windows
mongod
```

### Port Already in Use
Change the port in `.env` file:
```
PORT=5001
```

### CORS Error
Ensure the frontend URL matches in backend `server.js`:
```javascript
app.use(cors({ origin: 'http://localhost:5173' }));
```

## License

MIT License

## Support

For issues and questions, please create an issue in the repository.

---

Happy Shopping! 🛍️
