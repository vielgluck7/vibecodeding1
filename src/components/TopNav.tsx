import { AppBar, Box, Button, Toolbar, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

export const TopNav = () => {
  const { user, logout } = useAuth();

  return (
    <AppBar position="sticky" color="transparent" elevation={0}>
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Typography
          variant="h6"
          component={RouterLink}
          to="/"
          sx={{ textDecoration: 'none', color: 'inherit', fontWeight: 700 }}
        >
          SaaS Starter
        </Typography>
        <Box display="flex" gap={2}>
          {user ? (
            <>
              <Button component={RouterLink} to="/dashboard" variant="contained">
                Dashboard
              </Button>
              <Button variant="outlined" onClick={() => logout()}>
                Sign out
              </Button>
            </>
          ) : (
            <>
              <Button component={RouterLink} to="/login" variant="outlined">
                Sign in
              </Button>
              <Button component={RouterLink} to="/register" variant="contained">
                Get started
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};
