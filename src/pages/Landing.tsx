import { Box, Button, Card, CardContent, Container, Grid, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { TopNav } from '../components/TopNav';

export const Landing = () => {
  return (
    <Box sx={{ minHeight: '100vh', background: 'linear-gradient(135deg, #F6F2EF 0%, #EFE7E1 100%)' }}>
      <TopNav />
      <Container sx={{ py: 10 }}>
        <Stack spacing={4} alignItems="flex-start">
          <Typography variant="h2" fontWeight={700}>
            Launch your SaaS with confident speed.
          </Typography>
          <Typography variant="h6" maxWidth={600} color="text.secondary">
            A modern React + Firebase + Google Cloud scaffold with production-ready routing, auth, Firestore, and CI/CD.
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Button component={RouterLink} to="/register" variant="contained" size="large">
              Start free
            </Button>
            <Button component={RouterLink} to="/login" variant="outlined" size="large">
              Sign in
            </Button>
          </Stack>
        </Stack>
        <Grid container spacing={3} mt={6}>
          {[
            {
              title: 'Secure Auth',
              description: 'Google + email/password auth with protected routes.'
            },
            {
              title: 'Cloud Ready',
              description: 'Deploy both web and API services to Cloud Run.'
            },
            {
              title: 'Built-in CI/CD',
              description: 'GitHub Actions pipeline for build and deploy.'
            }
          ].map((item) => (
            <Grid item xs={12} md={4} key={item.title}>
              <Card elevation={0} sx={{ border: '1px solid #E0D7CF' }}>
                <CardContent>
                  <Typography variant="h6" fontWeight={600}>
                    {item.title}
                  </Typography>
                  <Typography color="text.secondary" mt={1}>
                    {item.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};
