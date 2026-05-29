# Smart Crop Yield & Profit Prediction - Frontend

Modern React frontend for the Smart Crop Yield & Profit Prediction system.

## 🚀 Features

- ✨ Modern, responsive UI with Tailwind CSS
- 🎨 Dark theme with green agriculture aesthetics
- 📊 Real-time crop yield and profit predictions
- 🌐 React Router for navigation
- 🔄 Axios for API integration
- ⚡ Vite for fast development
- 🎭 Smooth animations and transitions
- 📱 Mobile-first responsive design

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Flask backend running on http://127.0.0.1:5000

## 🛠️ Installation

1. Navigate to the frontend directory:
```bash
cd frontend_temp
```

2. Install dependencies:
```bash
npm install
```

## 🏃 Running the Application

### Development Mode
```bash
npm run dev
```
The application will start on http://localhost:3000

### Production Build
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 📁 Project Structure

```
frontend_temp/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── HeroSection.jsx
│   │   ├── PredictionForm.jsx
│   │   ├── ResultCard.jsx
│   │   └── Loader.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   └── About.jsx
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🔌 API Integration

The frontend connects to the Flask backend at `http://127.0.0.1:5000`

### Prediction Endpoint
```javascript
POST /predict
{
  "rainfall": 800,
  "temperature": 25,
  "humidity": 70,
  "soil_type": "Loamy",
  "crop_type": "Rice",
  "area": 10
}
```

## 🎨 Technologies Used

- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **Axios** - HTTP client

## 📦 Dependencies

```json
{
  "react": "^18.3.1",
  "react-dom": "^18.3.1",
  "react-router-dom": "^6.22.0",
  "axios": "^1.6.7"
}
```

## 🎯 Form Inputs

- **Rainfall** - Amount in millimeters
- **Temperature** - In Celsius
- **Humidity** - Percentage (0-100)
- **Soil Type** - Loamy, Sandy, Clay, Silty, Peaty, Chalky, Saline
- **Crop Type** - Rice, Wheat, Maize, Cotton, Sugarcane, etc.
- **Area** - In hectares

## 🌟 Features Breakdown

### Components

1. **Navbar** - Responsive navigation with mobile menu
2. **HeroSection** - Eye-catching landing section with stats
3. **PredictionForm** - Main form for crop predictions
4. **ResultCard** - Beautiful display of prediction results
5. **Loader** - Animated loading spinner
6. **Footer** - Site footer with links

### Pages

1. **Home** - Main page with hero, form, and features
2. **About** - Information about the platform

## 🔧 Configuration

### Vite Config
The Vite configuration includes:
- React plugin
- Tailwind CSS plugin
- Proxy setup for API calls

### API Service
Located in `src/services/api.js`, handles all backend communication.

## 🎨 Styling

- Dark theme with slate colors
- Green accent colors for agriculture theme
- Gradient effects and animations
- Responsive breakpoints for all devices
- Custom scrollbar styling

## 🚀 Deployment

1. Build the production version:
```bash
npm run build
```

2. The `dist` folder will contain the production-ready files

3. Deploy to your preferred hosting service (Vercel, Netlify, etc.)

## 🤝 Backend Integration

Make sure your Flask backend is running before starting the frontend:

```bash
cd backend
python app.py
```

## 📝 License

MIT License

## 👥 Support

For issues or questions, please contact the development team.
