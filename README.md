# Weather App

A beautiful and responsive weather application built with React, Vite, and Tailwind CSS.

## Features

- 🌤️ Real-time weather data from WeatherAPI.com
- 🔍 Search weather by city name
- 🎨 Beautiful gradient UI with custom CSS
- 📱 Fully responsive design
- ⚡ Fast development with Vite
- 🎯 Component-based architecture

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- WeatherAPI.com API key (free from https://www.weatherapi.com/)

## Installation

1. Clone the repository or extract the files

2. Navigate to the project directory:
   ```bash
   cd weather-app
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Get your API key:
   - Sign up at https://www.weatherapi.com/
   - Go to your account dashboard
   - Copy your API key

5. Add your API key:
   - Open `src/components/WeatherApp.jsx`
   - Replace `YOUR_API_KEY_HERE` with your actual API key

## Running the App

Start the development server:
```bash
npm run dev
```

The app will open automatically in your browser at `http://localhost:3000`

## Build for Production

Create a production build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
weather-app/
├── public/
├── src/
│   ├── components/
│   │   ├── WeatherApp.jsx      # Main weather app component
│   │   ├── SearchBar.jsx        # Search input component
│   │   ├── WeatherDisplay.jsx   # Weather information display
│   │   ├── WeatherIcon.jsx      # Weather icon component
│   │   └── WeatherDetails.jsx   # Detailed weather metrics
│   ├── App.jsx                  # Root component
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global styles
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Technologies Used

- **React** - UI library
- **Vite** - Build tool and dev server
- **CSS3** - Custom styling with modern CSS
- **Lucide React** - Beautiful icon library
- **WeatherAPI.com** - Weather data provider

## Available Weather Information

- Current temperature
- Weather condition and description
- Humidity percentage
- Wind speed
- Atmospheric pressure
- Visibility
- "Feels like" temperature

## License

MIT License - feel free to use this project for learning or personal use.

## Contributing

Feel free to fork this project and submit pull requests for any improvements!
