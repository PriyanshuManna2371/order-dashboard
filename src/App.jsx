import { useMemo, useState } from 'react'
import {
  AppBar, Avatar, Box, Container, CssBaseline, FormControl, InputLabel,
  MenuItem, Select, Table, TableBody, TableCell, TableHead, TableRow,
  Toolbar, Typography,
} from '@mui/material'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts'
import './App.css'

const orders = [
  { id: 'ORD-1048', customer: 'Ava Patel', category: 'Electronics', status: 'Completed', amount: 1240, date: '2026-08-01' },
  { id: 'ORD-1049', customer: 'Noah Singh', category: 'Furniture', status: 'Processing', amount: 860, date: '2026-08-03' },
  { id: 'ORD-1050', customer: 'Mia Roy', category: 'Clothing', status: 'Pending', amount: 420, date: '2026-08-08' },
  { id: 'ORD-1051', customer: 'Leo Das', category: 'Electronics', status: 'Cancelled', amount: 650, date: '2026-08-10' },
  { id: 'ORD-1052', customer: 'Emma Khan', category: 'Furniture', status: 'Completed', amount: 980, date: '2026-08-16' },
  { id: 'ORD-1053', customer: 'James Roy', category: 'Clothing', status: 'Processing', amount: 510, date: '2026-08-22' },
]

const trend = [
  { month: 'Mar', revenue: 18000, sales: 420 }, { month: 'Apr', revenue: 24000, sales: 510 },
  { month: 'May', revenue: 22000, sales: 480 }, { month: 'Jun', revenue: 31000, sales: 630 },
  { month: 'Jul', revenue: 29000, sales: 590 }, { month: 'Aug', revenue: 38000, sales: 760 },
]

const statusColors = { Completed: '#22c55e', Processing: '#3b82f6', Pending: '#f59e0b', Cancelled: '#ef4444' }

function App() {
  const [dateRange, setDateRange] = useState('all')
  const [category, setCategory] = useState('all')
  const [status, setStatus] = useState('all')

  const filtered = useMemo(() => orders.filter((order) =>
    (category === 'all' || order.category === category) &&
    (status === 'all' || order.status === status) &&
    (dateRange === 'all' || order.date >= dateRange)
  ), [category, status, dateRange])

  const statusData = Object.keys(statusColors).map((name) => ({
    name, value: filtered.filter((order) => order.status === name).length,
  }))
  const revenue = filtered.reduce((sum, order) => sum + order.amount, 0)

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f4f7fb' }}>
      <CssBaseline />
      <AppBar position="static" elevation={0} color="transparent" sx={{ bgcolor: 'white', borderBottom: '1px solid #e5e7eb' }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1, color: '#172033', fontWeight: 800 }}>Order Analytics</Typography>
          <Avatar sx={{ bgcolor: '#5758d9' }}>AP</Avatar>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, mb: 3 }}>Dashboard</Typography>

        <Box className="filters">
          <FormControl size="small">
            <InputLabel>Date range</InputLabel>
            <Select label="Date range" value={dateRange} onChange={(event) => setDateRange(event.target.value)}>
              <MenuItem value="all">All dates</MenuItem>
              <MenuItem value="2026-08-10">August 10 onward</MenuItem>
              <MenuItem value="2026-08-20">August 20 onward</MenuItem>
            </Select>
          </FormControl>
          <FormControl size="small">
            <InputLabel>Category</InputLabel>
            <Select label="Category" value={category} onChange={(event) => setCategory(event.target.value)}>
              <MenuItem value="all">All categories</MenuItem>
              <MenuItem value="Electronics">Electronics</MenuItem>
              <MenuItem value="Furniture">Furniture</MenuItem>
              <MenuItem value="Clothing">Clothing</MenuItem>
            </Select>
          </FormControl>
          <FormControl size="small">
            <InputLabel>Status</InputLabel>
            <Select label="Status" value={status} onChange={(event) => setStatus(event.target.value)}>
              <MenuItem value="all">All statuses</MenuItem>
              {Object.keys(statusColors).map((name) => <MenuItem key={name} value={name}>{name}</MenuItem>)}
            </Select>
          </FormControl>
        </Box>

        <Box className="stats">
          <div className="stat-card"><span>Revenue</span><strong>${revenue.toLocaleString()}</strong></div>
          <div className="stat-card"><span>Sales</span><strong>{filtered.length * 124}</strong></div>
          <div className="stat-card"><span>Orders</span><strong>{filtered.length}</strong></div>
          <div className="stat-card"><span>Customers</span><strong>{new Set(filtered.map((order) => order.customer)).size}</strong></div>
        </Box>

        <Box className="charts">
          <div className="panel">
            <Typography variant="h6" sx={{ mb: 2 }}>Revenue / Sales Trend</Typography>
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={trend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" /><YAxis />
                <Tooltip /><Legend />
                <Line type="monotone" dataKey="revenue" stroke="#5758d9" strokeWidth={3} />
                <Line type="monotone" dataKey="sales" stroke="#14b8a6" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="panel">
            <Typography variant="h6" sx={{ mb: 2 }}>Order Status</Typography>
            <ResponsiveContainer width="100%" height={320}>
              <PieChart>
                <Pie data={statusData} dataKey="value" nameKey="name" outerRadius={105} label>
                  {statusData.map((entry) => <Cell key={entry.name} fill={statusColors[entry.name]} />)}
                </Pie>
                <Tooltip /><Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Box>

        <div className="panel table-panel">
          <Typography variant="h6" sx={{ mb: 2 }}>Recent Orders</Typography>
          <Table>
            <TableHead><TableRow><TableCell>Order</TableCell><TableCell>Customer</TableCell><TableCell>Category</TableCell><TableCell>Status</TableCell><TableCell align="right">Amount</TableCell></TableRow></TableHead>
            <TableBody>
              {filtered.map((order) => (
                <TableRow key={order.id}>
                  <TableCell>{order.id}</TableCell><TableCell>{order.customer}</TableCell><TableCell>{order.category}</TableCell>
                  <TableCell><span className="status" style={{ '--status': statusColors[order.status] }}>{order.status}</span></TableCell>
                  <TableCell align="right">${order.amount}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {filtered.length === 0 && <Typography sx={{ p: 3, textAlign: 'center' }}>No orders match the filters.</Typography>}
        </div>
      </Container>
    </Box>
  )
}

export default App
