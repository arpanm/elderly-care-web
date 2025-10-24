# Elderly Care Assistant Web App

A React-based web application designed to assist elderly people with daily tasks and provide companionship through voice interaction.

## Features

1. **Task Assistant**
   - Voice-controlled task management
   - Create and track tasks like bill payments, grocery ordering, and appointments
   - Mark tasks as complete/pending
   - View task history

2. **Companion Assistant**
   - Voice interaction for companionship
   - Storytelling feature
   - Music playback
   - Simple conversation capabilities

## Setup Instructions

1. **Prerequisites**
   - Node.js (v14 or higher)
   - npm or yarn

2. **Installation**
   ```bash
   # Clone the repository
   git clone [repository-url]

   # Navigate to the project directory
   cd elderly-care-web

   # Install dependencies
   npm install
   # or
   yarn install
   ```

3. **Running the App**
   ```bash
   # Start the development server
   npm start
   # or
   yarn start
   ```

   The app will open in your default web browser at `http://localhost:3000`

## Voice Commands

### Task Assistant
- "Create task" - Create a new task
- "Mark task complete" - Mark the current task as complete
- "Show my tasks" - Display all tasks

### Companion Assistant
- "Tell me a story" - Start storytelling
- "Play music" - Start music playback
- "Stop" - Stop current activity

## Technologies Used

- React
- TypeScript
- Material-UI
- React Router
- Web Speech API (for voice recognition)

## Project Structure

```
elderly-care-web/
├── src/
│   ├── App.tsx              # Main application component
│   │   ├── screens/
│   │   │   ├── HomeScreen.tsx   # Home screen with main options
│   │   │   ├── TaskScreen.tsx   # Task management screen
│   │   │   └── CompanionScreen.tsx # Companion features screen
│   │   └── index.tsx            # Application entry point
│   ├── package.json             # Project dependencies
│   └── README.md                # Project documentation
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.
