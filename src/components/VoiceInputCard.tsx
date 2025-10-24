import React, { useState } from 'react';
import { Card, CardContent, Typography, Button, Box } from '@mui/material';
import MicIcon from '@mui/icons-material/Mic';
import MicOffIcon from '@mui/icons-material/MicOff';

const VoiceInputCard: React.FC = () => {
  const [isListening, setIsListening] = useState(false);

  const handleStartListening = () => {
    setIsListening(true);
    // TODO: Implement voice recognition logic
  };

  const handleStopListening = () => {
    setIsListening(false);
    // TODO: Implement stop voice recognition logic
  };

  return (
    <Card sx={{ mb: 4 }}>
      <CardContent>
        <Typography variant="h5" component="h2" gutterBottom>
          Voice Input
        </Typography>
        <Typography color="textSecondary" paragraph>
          Click the button below to start speaking
        </Typography>
        <Box display="flex" justifyContent="center">
          <Button
            variant="contained"
            color={isListening ? "secondary" : "primary"}
            startIcon={isListening ? <MicOffIcon /> : <MicIcon />}
            onClick={isListening ? handleStopListening : handleStartListening}
            sx={{ minWidth: 200 }}
          >
            {isListening ? "Stop Listening" : "Start Listening"}
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};

export default VoiceInputCard; 