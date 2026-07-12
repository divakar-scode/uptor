# Restaurant Ordering App

A React-based restaurant ordering application with a responsive UI, product menu, shopping cart, and checkout functionality.

## Features

- **Home Page**: Hero section with welcome message and call-to-action buttons
- **Navigation**: Responsive navigation bar with routing (no page refresh)
- **Menu Page**: Display food items from local JSON data with images, descriptions, and prices
- **Shopping Cart**: Add items, adjust quantities, and remove items
- **Checkout**: Order form with customer details and order summary
- **About Page**: Information about the restaurant
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop devices

## Getting Started

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

## Project Structure

```
src/
├── components/
│   ├── Navigation.js
│   └── MenuItem.js
├── pages/
│   ├── Home.js
│   ├── Menu.js
│   ├── Cart.js
│   ├── Checkout.js
│   └── About.js
├── data/
│   └── menu.json
├── App.js
└── index.js
```

## Technologies Used

- React 18
- React Router v6
- CSS3 for styling
- JSON for menu data

## Responsive Design

The app is fully responsive with breakpoints for mobile, tablet, and desktop devices.

## Future Enhancements

- Payment gateway integration
- User authentication
- Order tracking
- Admin dashboard for menu management
- Search and filter functionality
