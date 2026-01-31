import { Box, Button, Container, Divider, Stack, TextField, Typography } from '@mui/material';
import { useState } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { TopNav } from '../components/TopNav';

export const Login = () => {
  const { loginWithEmail, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleEmailLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    try {
      await loginWithEmail(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError('Login failed. Check your credentials.');
    }
  };

  const handleGoogleLogin = async () => {
    setError('');
    try {
      await loginWithGoogle();
      navigate('/dashboard');
    } catch (err) {
      setError('Google sign-in failed.');
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', background: '#F6F2EF' }}>
      <TopNav />
      <Container maxWidth="sm" sx={{ py: 8 }}>
        <Stack spacing={3}>
          <Typography variant="h4" fontWeight={700}>
            Welcome back
          </Typography>
          <Typography color="text.secondary">Sign in to your workspace.</Typography>
          <Box component="form" onSubmit={handleEmailLogin} display="grid" gap={2}>
            <TextField
              label="Email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
            <TextField
              label="Password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
            {error ? <Typography color="error">{error}</Typography> : null}
            <Button type="submit" variant="contained" size="large">
              Sign in
            </Button>
          </Box>
          <Divider>or</Divider>
          <Button variant="outlined" size="large" onClick={handleGoogleLogin}>
            Continue with Google
          </Button>
          <Typography variant="body2">
            Need an account? <Button component={RouterLink} to="/register">Create one</Button>
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
};
