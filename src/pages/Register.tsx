import { Box, Button, Container, Divider, Stack, TextField, Typography } from '@mui/material';
import { useState } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { TopNav } from '../components/TopNav';

export const Register = () => {
  const { registerWithEmail, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleRegister = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    try {
      await registerWithEmail(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError('Registration failed.');
    }
  };

  const handleGoogleLogin = async () => {
    setError('');
    try {
      await loginWithGoogle();
      navigate('/dashboard');
    } catch (err) {
      setError('Google sign-up failed.');
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', background: '#F6F2EF' }}>
      <TopNav />
      <Container maxWidth="sm" sx={{ py: 8 }}>
        <Stack spacing={3}>
          <Typography variant="h4" fontWeight={700}>
            Create your account
          </Typography>
          <Typography color="text.secondary">Join the SaaS starter workspace.</Typography>
          <Box component="form" onSubmit={handleRegister} display="grid" gap={2}>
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
              Create account
            </Button>
          </Box>
          <Divider>or</Divider>
          <Button variant="outlined" size="large" onClick={handleGoogleLogin}>
            Continue with Google
          </Button>
          <Typography variant="body2">
            Already have an account? <Button component={RouterLink} to="/login">Sign in</Button>
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
};
