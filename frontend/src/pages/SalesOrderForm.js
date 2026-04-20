import { useForm, useFieldArray } from 'react-hook-form';
import { TextField, Button, IconButton, Grid, Typography, Paper, Box, MenuItem } from '@mui/material';
import { Add, Delete, Save, ShoppingCart } from '@mui/icons-material';
import api from '../api/axios';

export default function SalesOrderForm() {
    const { register, control, handleSubmit, watch } = useForm({
        defaultValues: { customerId: '', items: [{ productId: '', quantity: 1, price: 0 }] }
    });

    const { fields, append, remove } = useFieldArray({ control, name: "items" });

    const onSubmit = async (data) => {
        try {
            await api.post('/sales-orders', data);
            alert("Order Created Successfully! Stock will be updated automatically.");
        } catch (err) { 
            console.error(err);
            alert("Failed to create order. Ensure backend is running.");
        }
    };

    return (
        <Box>
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>Create Sales Order</Typography>
            <Paper sx={{ p: 4 }}>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <Grid container spacing={3} sx={{ mb: 4 }}>
                        <Grid item xs={12} md={6}>
                            <TextField {...register('customerId')} label="Customer Name / ID" fullWidth required />
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <TextField label="Order Date" type="date" fullWidth defaultValue={new Date().toISOString().split('T')[0]} InputLabelProps={{ shrink: true }} />
                        </Grid>
                    </Grid>
                    
                    <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                        <ShoppingCart /> Line Items
                    </Typography>
                    
                    {fields.map((field, index) => (
                        <Grid container spacing={2} key={field.id} sx={{ mb: 2, alignItems: 'center' }}>
                            <Grid item xs={12} md={4}>
                                <TextField {...register(`items.${index}.productId`)} label="Product SKU/ID" fullWidth required />
                            </Grid>
                            <Grid item xs={6} md={2}>
                                <TextField {...register(`items.${index}.quantity`)} label="Qty" type="number" fullWidth required />
                            </Grid>
                            <Grid item xs={6} md={3}>
                                <TextField {...register(`items.${index}.price`)} label="Unit Price" type="number" fullWidth required />
                            </Grid>
                            <Grid item xs={12} md={3} sx={{ textAlign: 'right' }}>
                                <IconButton onClick={() => remove(index)} color="error" disabled={fields.length === 1}>
                                    <Delete />
                                </IconButton>
                            </Grid>
                        </Grid>
                    ))}

                    <Button 
                        startIcon={<Add />} 
                        onClick={() => append({ productId: '', quantity: 1, price: 0 })} 
                        variant="outlined" 
                        sx={{ mt: 1, mb: 4 }}
                    >
                        Add Product Row
                    </Button>

                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
                        <Button variant="outlined" color="inherit">Cancel</Button>
                        <Button type="submit" variant="contained" startIcon={<Save />} size="large">
                            Submit Order
                        </Button>
                    </Box>
                </form>
            </Paper>
        </Box>
    );
}