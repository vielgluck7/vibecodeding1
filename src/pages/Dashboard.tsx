import { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Divider,
  Stack,
  TextField,
  Typography
} from '@mui/material';
import { addDoc, collection, deleteDoc, doc, getDocs, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { TopNav } from '../components/TopNav';

interface Item {
  id: string;
  name: string;
}

export const Dashboard = () => {
  const [items, setItems] = useState<Item[]>([]);
  const [newItem, setNewItem] = useState('');
  const [apiStatus, setApiStatus] = useState('');
  const [apiError, setApiError] = useState('');

  const fetchItems = async () => {
    const snapshot = await getDocs(collection(db, 'items'));
    const rows = snapshot.docs.map((docRef) => ({
      id: docRef.id,
      name: docRef.data().name as string
    }));
    setItems(rows);
  };

  const addItem = async () => {
    if (!newItem.trim()) return;
    await addDoc(collection(db, 'items'), {
      name: newItem.trim(),
      createdAt: serverTimestamp()
    });
    setNewItem('');
    await fetchItems();
  };

  const removeItem = async (id: string) => {
    await deleteDoc(doc(db, 'items', id));
    await fetchItems();
  };

  const checkApi = async () => {
    setApiError('');
    try {
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/health`);
      const data = await response.json();
      setApiStatus(data.status ?? 'ok');
    } catch (error) {
      setApiError('Unable to reach API service.');
    }
  };

  useEffect(() => {
    fetchItems();
    checkApi();
  }, []);

  return (
    <Box sx={{ minHeight: '100vh', background: '#F6F2EF' }}>
      <TopNav />
      <Container sx={{ py: 6 }}>
        <Stack spacing={3}>
          <Typography variant="h4" fontWeight={700}>
            Dashboard
          </Typography>
          <Card sx={{ border: '1px solid #E0D7CF' }}>
            <CardContent>
              <Typography variant="h6" fontWeight={600}>
                API status
              </Typography>
              <Typography color="text.secondary" mt={1}>
                {apiError ? apiError : `Service status: ${apiStatus || 'loading...'}`}
              </Typography>
              <Button variant="outlined" sx={{ mt: 2 }} onClick={checkApi}>
                Refresh
              </Button>
            </CardContent>
          </Card>
          <Card sx={{ border: '1px solid #E0D7CF' }}>
            <CardContent>
              <Typography variant="h6" fontWeight={600}>
                Firestore items
              </Typography>
              <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} mt={2}>
                <TextField
                  label="New item"
                  value={newItem}
                  onChange={(event) => setNewItem(event.target.value)}
                  fullWidth
                />
                <Button variant="contained" onClick={addItem}>
                  Add
                </Button>
              </Stack>
              <Divider sx={{ my: 2 }} />
              <Stack spacing={1}>
                {items.map((item) => (
                  <Box
                    key={item.id}
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                  >
                    <Typography>{item.name}</Typography>
                    <Button size="small" color="secondary" onClick={() => removeItem(item.id)}>
                      Delete
                    </Button>
                  </Box>
                ))}
                {items.length === 0 ? (
                  <Typography color="text.secondary">No items yet. Add your first one.</Typography>
                ) : null}
              </Stack>
            </CardContent>
          </Card>
        </Stack>
      </Container>
    </Box>
  );
};
