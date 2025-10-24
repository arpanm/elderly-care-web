import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { VoiceProvider } from './contexts/VoiceContext';
import HomeScreen from './screens/HomeScreen';
import TaskScreen from './screens/TaskScreen';
import CompanionScreen from './screens/CompanionScreen';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
    background: {
      default: '#f5f5f5',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
});

const App: React.FC = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <VoiceProvider>
        <Router>
          <Routes>
            <Route path="/" element={<HomeScreen />} />
            <Route path="/tasks" element={<TaskScreen />} />
            <Route path="/companion" element={<CompanionScreen />} />
          </Routes>
        </Router>
      </VoiceProvider>
    </ThemeProvider>
  );
};

export default App; 