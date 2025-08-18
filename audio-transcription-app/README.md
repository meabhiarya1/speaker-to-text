# Audio Transcription App

This project is an audio transcription application that captures audio from either a microphone or speakers and transcribes it into text in real time. The application is built using React for the frontend and Node.js with Express for the backend.

## Project Structure

The project is organized into two main directories: `backend` and `frontend`.

### Backend

- **src/server.js**: Entry point for the backend application. Sets up the Express server and manages requests.
- **src/transcriptionService.js**: Contains the `TranscriptionService` class for handling audio input and transcription.
- **package.json**: Lists the dependencies required for the backend application.

### Frontend

- **public/index.html**: Main HTML file for the React application.
- **src/App.jsx**: Main component that manages transcription state and renders the UI.
- **src/components/TranscriptionDisplay.jsx**: Displays the transcribed text in real time.
- **src/services/api.js**: Contains functions for making API calls to the backend.
- **package.json**: Lists the dependencies required for the frontend application.

## Setup Instructions

### Backend

1. Navigate to the `backend` directory:
   ```
   cd backend
   ```

2. Install the dependencies:
   ```
   npm install
   ```

3. Start the backend server:
   ```
   node src/server.js
   ```

### Frontend

1. Navigate to the `frontend` directory:
   ```
   cd frontend
   ```

2. Install the dependencies:
   ```
   npm install
   ```

3. Start the frontend application:
   ```
   npm start
   ```

## Usage

Once both the backend and frontend are running, you can access the application in your web browser. The frontend will provide a user interface to start and stop transcription, as well as display the transcribed text in real time.

## Additional Notes

- Ensure that your microphone permissions are enabled for the application to capture audio.
- The application supports switching between different audio input sources.