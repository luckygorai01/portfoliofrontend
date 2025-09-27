import React from 'react';
import {
  Container,
  Typography,
  Button,
  Avatar,
  Grid,
  Box,
  AppBar,
  Toolbar,
  useScrollTrigger,
  Fade,
  Paper,
} from '@mui/material';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import Typical from 'react-typical'; 

import MyPhoto from './MyPhoto.jpg';

const HomePage = () => {
  const trigger = useScrollTrigger({ threshold: 150 });

  return (
    <>
      {/* Scroll header */}
      <Fade in={trigger}>
        <AppBar
          position="fixed"
          color="default"
          elevation={4}
          sx={{ backdropFilter: 'blur(8px)', bgcolor: 'rgba(255,255,255,0.8)' }}
        >
          <Toolbar>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
              Lucky Kumar Gorai
            </Typography>
          </Toolbar>
        </AppBar>
      </Fade>

      {/* Background and main container */}
      <Box
        sx={{
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          py: 8,
        }}
      >
        <Container maxWidth="md" sx={{ bgcolor: 'rgba(0,0,0,0.5)', borderRadius: 3, p: 4 }}>
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} sm={4}>
              <Avatar
                alt="Lucky Kumar Gorai"
                src={MyPhoto}
                sx={{
                  width: 160,
                  height: 160,
                  margin: 'auto',
                  boxShadow: '0 0 20px rgba(255,255,255,0.7)',
                  borderRadius: '50%',
                  border: '3px solid white',
                  transition: 'transform 0.3s ease',
                  '&:hover': {
                    transform: 'scale(1.05)',
                    boxShadow: '0 0 30px rgba(255,255,255,1)',
                  },
                }}
              />
            </Grid>
            <Grid item xs={12} sm={8}>
              <Typography variant="h3" fontWeight="bold" gutterBottom>
                Hi, I'm Lucky Kumar Gorai
              </Typography>
              <Typography
                variant="h5"
                sx={{ fontWeight: 500, mb: 3, minHeight: 50 }}
                component="div"
              >
                <Typical
                  steps={[
                    'Full Stack Developer', 1500,
                    'React Enthusiast', 1500,
                    'Node.js Ninja', 1500,
                    'Python Lover', 1500,
                  ]}
                  loop={Infinity}
                  wrapper="span"
                />
              </Typography>
              <Typography variant="body1" paragraph sx={{ opacity: 0.8 }}>
                Passionate developer crafting efficient and scalable web applications.
                Skilled in JavaScript, React, Node.js, and more. I love turning ideas into code.
              </Typography>

              <Box display="flex" gap={2} flexWrap="wrap" mt={2}>
                <Button
                  variant="contained"
                  color="primary"
                  href="/Lucky's Kumar Gorai Internship Resume.pdf"
                  download="Lucky_Kumar_Gorai_Internship_Resume.pdf"
                  sx={{
                    px: 4,
                    py: 1.5,
                    fontWeight: 'bold',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
                    transition: 'transform 0.3s ease',
                    '&:hover': {
                      transform: 'scale(1.05)',
                      boxShadow: '0 6px 20px rgba(0,0,0,0.5)',
                    },
                  }}
                >
                  Download Resume
                </Button>

                <Button
                  variant="outlined"
                  startIcon={<GitHubIcon />}
                  href="https://github.com/yourusername"
                  target="_blank"
                  sx={{
                    borderColor: 'white',
                    color: 'white',
                    px: 3,
                    '&:hover': {
                      borderColor: '#4caf50',
                      color: '#4caf50',
                      backgroundColor: 'rgba(255,255,255,0.1)',
                    },
                  }}
                >
                  GitHub
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<LinkedInIcon />}
                  href="https://linkedin.com/in/yourprofile"
                  target="_blank"
                  sx={{
                    borderColor: 'white',
                    color: 'white',
                    px: 3,
                    '&:hover': {
                      borderColor: '#0077b5',
                      color: '#0077b5',
                      backgroundColor: 'rgba(255,255,255,0.1)',
                    },
                  }}
                >
                  LinkedIn
                </Button>
              </Box>
            </Grid>
          </Grid>

          {/* Skills */}
          <Box mt={8}>
            <Paper
              elevation={6}
              sx={{
                p: 3,
                borderRadius: 3,
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <Typography variant="h4" fontWeight="bold" gutterBottom>
                Skills
              </Typography>
              <Typography variant="body1" sx={{ color: 'white' }}>
                JavaScript, React, Node.js, Express, MongoDB, Python, Git, Docker, Firebase, and more.
              </Typography>
            </Paper>
          </Box>

          {/* Projects */}
          <Box mt={8} mb={8}>
            <Paper
              elevation={6}
              sx={{
                p: 3,
                borderRadius: 3,
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <Typography variant="h4" fontWeight="bold" gutterBottom>
                Featured Projects
              </Typography>
              <Typography variant="body2" sx={{ color: 'white' }}>
                {/* Replace this with your real projects */}
                Coming soon! Check out my GitHub for the latest.
              </Typography>
            </Paper>
          </Box>
        </Container>
      </Box>
    </>
  );
};

export default HomePage;
