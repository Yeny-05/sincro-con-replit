# Sincro con Replit

## Overview
This is a practice project for learning cloud-based programming environments using Replit. It's a simple Node.js web application that demonstrates:
- Express.js web server
- Static file serving
- RESTful API endpoints
- Interactive frontend with JavaScript

## Project Structure
```
├── server.js           # Main Express server (runs on port 5000)
├── package.json        # Node.js dependencies and scripts
├── public/             # Static frontend files
│   ├── index.html     # Main HTML page
│   ├── style.css      # Styles
│   └── script.js      # Client-side JavaScript
└── README.md          # Project description
```

## Technologies
- **Backend**: Node.js with Express.js
- **Frontend**: HTML, CSS, JavaScript (Vanilla)
- **Server Port**: 5000 (configured for Replit environment)
- **Host**: 0.0.0.0 (allows proxy access)

## Running the Project
The project runs automatically via the Web Server workflow:
- Command: `npm start`
- The server listens on `0.0.0.0:5000`
- Access via the Replit webview

## API Endpoints
- `GET /` - Serves the main HTML page
- `GET /api/hello` - Returns a JSON greeting message with timestamp

## Recent Changes
- 2025-11-20: Initial setup for Replit environment
  - Created Express.js server
  - Added static file serving
  - Created responsive frontend with Spanish language content
  - Configured workflow for port 5000
  - Set up deployment configuration

## Deployment
This application is configured for Replit deployment with:
- Deployment type: Autoscale (stateless web application)
- Run command: `npm start`
- No build step required (pure JavaScript)
