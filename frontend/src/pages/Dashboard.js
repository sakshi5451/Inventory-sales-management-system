import { Grid, Paper, Typography, Box } from '@mui/material';
import { Line, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend);

export default function Dashboard() {
  const salesData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      label: 'Monthly Revenue ($)',
      data: [12000, 19000, 15000, 25000, 22000, 30000],
      borderColor: '#1976d2',
      backgroundColor: 'rgba(25, 118, 210, 0.2)',
      tension: 0.4,
      fill: true
    }]
  };

  const stockData = {
    labels: ['Servers', 'Laptops', 'Mice', 'Keyboards'],
    datasets: [{
      label: 'Units in Stock',
      data: [10, 25, 100, 80],
      backgroundColor: ['#2196f3', '#4caf50', '#ff9800', '#f44336']
    }]
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>Dashboard</Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" gutterBottom>Sales Analytics</Typography>
            <Line data={salesData} options={{ responsive: true }} />
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" gutterBottom>Inventory Levels</Typography>
            <Bar data={stockData} options={{ responsive: true }} />
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
