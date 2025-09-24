# E-Commerce Web Application Project

This project is a simple e-commerce web application designed for resume and learning purposes. It features a clear, easy-to-understand frontend using HTML, CSS, and JavaScript, and a minimal backend using Node.js and Express.

## Features
- **Product Listing**: Dynamic product display fetched from backend API
- **Shopping Cart**: Add/remove items with real-time cart updates
- **Simple Checkout**: Basic checkout flow with backend communication
- **RESTful API**: Backend endpoints for products and cart operations

## Technologies Used
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **Dependencies**: CORS for cross-origin requests

## Project Structure
```
├── public/
│   ├── index.html      # Main HTML page
│   ├── style.css       # Styling and layout
│   └── script.js       # Frontend JavaScript logic
├── server.js           # Express server and API endpoints
├── products.json       # Sample product data
├── package.json        # Node.js dependencies
└── README.md          # Project documentation
```

## How to Run
1. **Prerequisites**: Install Node.js (v14 or higher)
2. **Install Dependencies**: 
   ```bash
   npm install
   ```
3. **Start the Server**:
   ```bash
   npm start
   ```
4. **Access the Application**: Open browser to `http://localhost:3000`

## API Endpoints
- `GET /api/products` - Fetch all products
- `POST /api/cart` - Process cart checkout

## Code Explanation (Perfect for Interviews)

### Frontend Architecture
- **HTML**: Semantic structure with clear section divisions
- **CSS**: Modern styling with flexbox layout and responsive design
- **JavaScript**: 
  - Fetch API for backend communication
  - DOM manipulation for dynamic content updates
  - Event handling for user interactions

### Backend Architecture
- **Express Server**: Lightweight REST API server
- **Static File Serving**: Serves frontend files from public directory
- **CORS Configuration**: Enables frontend-backend communication
- **JSON Data Handling**: Simple product data management

### Key Features to Highlight
1. **Asynchronous Programming**: Uses Promises and async/await patterns
2. **REST API Design**: Clean endpoint structure following REST principles
3. **Separation of Concerns**: Clear division between frontend and backend
4. **Error Handling**: Basic error management and user feedback
5. **Modular Code**: Well-organized, readable code structure

## Resume Talking Points
- Demonstrates full-stack development capabilities
- Shows understanding of client-server architecture
- Exhibits knowledge of modern JavaScript (ES6+)
- Illustrates REST API design and implementation
- Showcases responsive web design principles

---
This project effectively demonstrates web development fundamentals and is perfect for technical interviews and portfolio presentations.
