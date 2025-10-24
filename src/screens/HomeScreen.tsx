import React from 'react';
import { Box, Container, Typography, Card, CardContent, CardActionArea } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import VoiceInputCard from '../components/VoiceInputCard';

const HomeScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom align="center">
          Elderly Care Assistant
        </Typography>
        
        <VoiceInputCard />

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3, mt: 4 }}>
          <Card>
            <CardActionArea onClick={() => navigate('/tasks')}>
              <CardContent>
                <Typography variant="h5" component="h2">
                  Tasks
                </Typography>
                <Typography color="textSecondary">
                  Manage your daily tasks and reminders
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
          
          <Card>
            <CardActionArea onClick={() => navigate('/companion')}>
              <CardContent>
                <Typography variant="h5" component="h2">
                  Companion
                </Typography>
                <Typography color="textSecondary">
                  Chat with your virtual companion
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        </Box>
      </Box>
    </Container>
  );
};

export default HomeScreen; 