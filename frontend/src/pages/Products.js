import { useState, useEffect } from 'react';
import api from '../api/axios';
import { 
  Container, Typography, Table, TableBody, TableCell, 
  TableHead, TableRow, Paper, Box, Button, TextField 
} from '@mui/material';
import { Add } from '@mui/icons-material';

export default function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await api.get('/products');
      setProducts(res.data);
    } catch (err) {
      console.error('Failed to fetch products', err);
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold' }}>Product Inventory</Typography>
        <Button variant="contained" startIcon={<Add />}>Add Product</Button>
      </Box>
      <Paper elevation={2}>
        <Table>
          <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
            <TableRow>
              <TableCell>SKU</TableCell>
              <TableCell>Product Name</TableCell>
              <TableCell align="right">Unit Price</TableCell>
              <TableCell align="right">Stock Quantity</TableCell>
              <TableCell>Reorder Level</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {products.length > 0 ? products.map((row) => (
              <TableRow key={row.id}>
                <TableCell sx={{ fontWeight: 'medium' }}>{row.sku}</TableCell>
                <TableCell>{row.name}</TableCell>
                <TableCell align="right">${row.price.toFixed(2)}</TableCell>
                <TableCell align="right" sx={{ color: row.stockQuantity <= row.reorderLevel ? 'error.main' : 'inherit', fontWeight: 'bold' }}>
                    {row.stockQuantity}
                </TableCell>
                <TableCell>{row.reorderLevel}</TableCell>
              </TableRow>
            )) : (
              <TableRow><TableCell colSpan={5} align="center">No products found. Run the sample data SQL script.</TableCell></TableRow>
            )}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
}
