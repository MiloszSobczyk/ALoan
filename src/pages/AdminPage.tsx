import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Card,
  CardContent,
  IconButton,
  Avatar,
  Stack,
  useTheme,
} from "@mui/material";
import { Menu as MenuIcon, Notifications } from "@mui/icons-material";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";

// --- Mock Data ---
const randomData = Array.from({ length: 7 }, (_, i) => ({
  day: `Day ${i + 1}`,
  value: Math.floor(Math.random() * 100) + 10,
}));

const pieData = [
  { name: "Active", value: 65 },
  { name: "Pending", value: 25 },
  { name: "Closed", value: 10 },
];

const COLORS = ["#4caf50", "#ff9800", "#f44336"];

// --- KPI card ---
function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <Card elevation={2} sx={{ flex: 1, minWidth: 150 }}>
      <CardContent>
        <Typography variant="subtitle2" color="text.secondary">
          {label}
        </Typography>
        <Typography variant="h5" fontWeight={700}>
          {value}
        </Typography>
      </CardContent>
    </Card>
  );
}

// --- Dashboard ---
export default function AdminPage() {
  const theme = useTheme();

  return (
    <Box sx={{ flexGrow: 1, minHeight: "100vh", backgroundColor: "background.default" }}>
      {/* Content */}
      <Box sx={{ p: 3, maxWidth: 1200, mx: "auto" }}>
        {/* KPI Cards */}
        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} mb={4}>
          <StatCard label="Active Users" value="1,245" />
          <StatCard label="Loans Approved" value="732" />
          <StatCard label="Pending Requests" value="56" />
          <StatCard label="Revenue (USD)" value="$48K" />
        </Stack>

        {/* Charts */}
        <Stack spacing={4}>
          {/* Line Chart */}
          <Card sx={{ height: 300 }}>
            <CardContent sx={{ height: "100%" }}>
              <Typography variant="h6" mb={2}>
                Weekly Activity
              </Typography>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={randomData}>
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke={theme.palette.primary.main}
                    strokeWidth={3}
                    dot={{ r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Pie + Bar Charts in horizontal row */}
          <Stack direction={{ xs: "column", md: "row" }} spacing={4}>
            {/* Pie Chart */}
            <Card sx={{ flex: 1, height: 300 }}>
              <CardContent sx={{ height: "100%" }}>
                <Typography variant="h6" mb={2}>
                  Loan Status Breakdown
                </Typography>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={pieData} dataKey="value" cx="50%" cy="50%" outerRadius={80} label>
                      {pieData.map((_, index) => (
                        <Cell key={index} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Bar Chart */}
            <Card sx={{ flex: 1, height: 300 }}>
              <CardContent sx={{ height: "100%" }}>
                <Typography variant="h6" mb={2}>
                  Monthly Revenue
                </Typography>

                <ResponsiveContainer width="100%" height="85%">
                  <BarChart data={randomData}>
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill={theme.palette.secondary.main} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
}
