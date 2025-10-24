import React, { useState } from 'react';
import { Container, Typography, Box, TextField, Button, Paper, Avatar } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'companion';
  timestamp: Date;
}

const CompanionScreen: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: 'Hello! I\'m your virtual companion. How can I help you today?',
      sender: 'companion',
      timestamp: new Date(),
    },
  ]);
  const [newMessage, setNewMessage] = useState('');

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const userMessage: Message = {
        id: Date.now(),
        text: newMessage,
        sender: 'user',
        timestamp: new Date(),
      };
      
      setMessages([...messages, userMessage]);
      setNewMessage('');

      // Simulate companion response
      setTimeout(() => {
        const companionMessage: Message = {
          id: Date.now() + 1,
          text: 'I understand. Is there anything specific you\'d like to talk about?',
          sender: 'companion',
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, companionMessage]);
      }, 1000);
    }
  };

  return (
    <Container maxWidth="md">
      <Box sx={{ my: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Virtual Companion
        </Typography>

        <Paper
          elevation={3}
          sx={{
            height: '60vh',
            overflow: 'auto',
            p: 2,
            mb: 2,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {messages.map((message) => (
            <Box
              key={message.id}
              sx={{
                display: 'flex',
                justifyContent: message.sender === 'user' ? 'flex-end' : 'flex-start',
                mb: 2,
              }}
            >
              <Box
                sx={{
                  maxWidth: '70%',
                  display: 'flex',
                  flexDirection: message.sender === 'user' ? 'row-reverse' : 'row',
                  alignItems: 'flex-start',
                  gap: 1,
                }}
              >
                <Avatar
                  sx={{
                    bgcolor: message.sender === 'user' ? 'primary.main' : 'secondary.main',
                  }}
                >
                  {message.sender === 'user' ? 'U' : 'C'}
                </Avatar>
                <Paper
                  sx={{
                    p: 2,
                    bgcolor: message.sender === 'user' ? 'primary.light' : 'grey.100',
                  }}
                >
                  <Typography>{message.text}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    {message.timestamp.toLocaleTimeString()}
                  </Typography>
                </Paper>
              </Box>
            </Box>
          ))}
        </Paper>

        <Box sx={{ display: 'flex', gap: 2 }}>
          <TextField
            fullWidth
            label="Type your message"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
          />
          <Button
            variant="contained"
            endIcon={<SendIcon />}
            onClick={handleSendMessage}
          >
            Send
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default CompanionScreen; 