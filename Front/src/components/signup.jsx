import React, {useState} from 'react';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import CssBaseline from '@mui/material/CssBaseline';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import { createTheme, ThemeProvider } from '@mui/material/styles';

import { useNavigate } from 'react-router-dom';

const defaultTheme = createTheme();

export default function SignIn() {
  const [user, setUser] = useState({
    username: '',
    password: '',
    first_name: '',
    last_name: ''
  });
  const [message, setMessage] = useState('');

  const navigate = useNavigate();
  
  const handleSubmit = async() => {
    setMessage('')
    try {
      let response = await fetch("http://127.0.0.1:8000/api/customers/add-user/", {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(user)
      })
      if(response.status === 200){
        navigate('/')
      }else {
        setMessage(response.status === 400 ? 'Fill in every box, or try another username.' : 'Something went wrong on the server.')
      }
    } catch (error) {
      console.error('Error:', error);
      setMessage('The server is not answering.')
    }
  };

  return (
    <ThemeProvider theme={defaultTheme}>
      <Container component="main" maxWidth="xs">
        <CssBaseline />
        <Box
          sx={{
            marginTop: 8,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <Avatar sx={{ m: 1, bgcolor: 'primary.main' }}>
            <LockOutlinedIcon />
          </Avatar>
          <Typography component="h1" variant="h5">
            Sign up
          </Typography>
          <Box component="div" sx={{ mt: 1 }}>
            <TextField
              margin="normal"
              required
              fullWidth
              id="email"
              label="username"
              name="email"
              autoComplete="email"
              autoFocus
              value={user.username}
              onChange={e => {
                setUser(data => ({
                  ...data,
                  username: e.target.value
                }))
              }}
            />
            <TextField
              margin="normal"
              required
              fullWidth
              name="password"
              label="Password"
              type="password"
              id="password"
              autoComplete="current-password"
              value={user.password}
              onChange={e => {
                setUser(data => ({
                  ...data,
                  password: e.target.value
                }))
              }}
            />
            <TextField
              margin="normal"
              required
              fullWidth
              id="email"
              label="first name"
              name="email"
              autoComplete="off"
              value={user.first_name}
              onChange={e => {
                setUser(data => ({
                  ...data,
                  first_name: e.target.value
                }))
              }}
            />
            <TextField
              margin="normal"
              required
              fullWidth
              id="email"
              label="Last Name"
              name="email"
              autoComplete="email"
              value={user.last_name}
              onChange={e => {
                setUser(data => ({
                  ...data,
                  last_name: e.target.value
                }))
              }}
            />
            {message && <Typography color="error" role="alert">{message}</Typography>}
            <Button
              onClick={handleSubmit}
              fullWidth
              variant="contained"
              sx={{ mt: 3, mb: 2 }}
            >
              Sign up
            </Button>
            
          </Box>
        </Box>
      </Container>
    </ThemeProvider>
  );
}