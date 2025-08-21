import React, { useState, useEffect } from 'react';
import { Line } from 'react-chartjs-2';
import axios from 'axios';
import secureLocalStorage from 'react-secure-storage';

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const styles = {
  card: {
    backgroundColor: '#fff',
    borderRadius: '10px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    padding: '20px',
    margin: '20px 0',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
  },
  cardTitle: {
    fontSize: '18px',
    fontWeight: '600',
    margin: '0',
  },
  cardBadge: {
    backgroundColor: '#EFF6FF',
    color: '#3B82F6',
    padding: '5px 10px',
    borderRadius: '20px',
    fontSize: '14px',
    fontWeight: '500',
  },
  chartContainer: {
    height: '300px',
  },
  filterContainer: {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px',
  },
  filterButton: {
    padding: '8px 16px',
    borderRadius: '6px',
    border: '1px solid #E5E7EB',
    backgroundColor: '#F9FAFB',
    cursor: 'pointer',
    fontSize: '14px',
  },
  activeFilter: {
    backgroundColor: '#3B82F6',
    color: 'white',
    border: '1px solid #3B82F6',
  },
};

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'top',
    },
  },
  scales: {
    y: {
      beginAtZero: false,
    },
  },
};

const Profitlossgraph = () => {
  const [timeRange, setTimeRange] = useState('daily');
  const [dailyData, setDailyData] = useState({
    labels: [],
    datasets: [
      {
        label: 'Profit',
        data: [],
        borderColor: '#10B981',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        tension: 0.3,
        fill: true,
        borderWidth: 2
      },
      {
        label: 'Loss',
        data: [],
        borderColor: '#EF4444',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        tension: 0.3,
        fill: true,
        borderWidth: 2
      }
    ]
  });
  const [weeklyData, setWeeklyData] = useState(null);
  const [monthlyData, setMonthlyData] = useState(null);
  const [loading, setLoading] = useState({
    daily: false,
    weekly: false,
    monthly: false
  });
  let token = secureLocalStorage.getItem("adminidtoken")

  useEffect(() => {
    fetchDailyData();
  }, []);

  const fetchDailyData = async () => {
    setLoading(prev => ({ ...prev, daily: true }));
    try {
      const options = {
        headers: {
          Authorization: `Bearer ${token}`
        },
      };
      const response = await axios.get(
        `${process.env.REACT_APP_API_KEY}dailyProfitLossGraph`,
        options
      );

      if (response.data.result && response.data.data) {
        const apiData = response.data.data;
        
        const formattedLabels = apiData.labels.map(date => {
          const d = new Date(date);
          return `${d.getDate()} ${d.toLocaleString('default', {month: 'short'})}`;
        });

        setDailyData({
          labels: formattedLabels,
          datasets: apiData.datasets.map(dataset => ({
            ...dataset,
            tension: 0.3,
            fill: true,
            borderWidth: 2
          }))
        });
      }
    } catch (err) {
      console.error("Error fetching daily data:", err);
    } finally {
      setLoading(prev => ({ ...prev, daily: false }));
    }
  };

  const fetchWeeklyData = async () => {
    setLoading(prev => ({ ...prev, weekly: true }));
    try {
      const options = {
        headers: {
          Authorization: `Bearer ${token}`
        },
      };
      const response = await axios.get(
        `${process.env.REACT_APP_API_KEY}weeklyProfitLossGraph`,
        options
      );

      if (response.data.result && response.data.data) {
        const apiData = response.data.data;
        setWeeklyData({
          labels: apiData.labels,
          datasets: apiData.datasets.map(dataset => ({
            ...dataset,
            tension: 0.3,
            fill: true,
            borderWidth: 2
          }))
        });
      }
    } catch (err) {
      console.error("Error fetching weekly data:", err);
    } finally {
      setLoading(prev => ({ ...prev, weekly: false }));
    }
  };

  const fetchMonthlyData = async () => {
    setLoading(prev => ({ ...prev, monthly: true }));
    try {
      const options = {
        headers: {
          Authorization: `Bearer ${token}`
        },
      };
      const response = await axios.get(
        `${process.env.REACT_APP_API_KEY}monthlyProfitLossGraph`,
        options
      );

      if (response.data.result && response.data.data) {
        const apiData = response.data.data;
        setMonthlyData({
          labels: apiData.labels,
          datasets: apiData.datasets.map(dataset => ({
            ...dataset,
            tension: 0.3,
            fill: true,
            borderWidth: 2
          }))
        });
      }
    } catch (err) {
      console.error("Error fetching monthly data:", err);
    } finally {
      setLoading(prev => ({ ...prev, monthly: false }));
    }
  };

  const handleTimeRangeChange = (range) => {
    setTimeRange(range);
    if (range === 'weekly' && !weeklyData) {
      fetchWeeklyData();
    } else if (range === 'monthly' && !monthlyData) {
      fetchMonthlyData();
    }
  };

  const getChartData = () => {
    switch (timeRange) {
      case 'weekly':
        return weeklyData || {
          labels: [],
          datasets: [
            {
              label: 'Profit',
              data: [],
              borderColor: '#10B981',
              backgroundColor: 'rgba(16, 185, 129, 0.1)',
              tension: 0.3,
              fill: true,
              borderWidth: 2
            },
            {
              label: 'Loss',
              data: [],
              borderColor: '#EF4444',
              backgroundColor: 'rgba(239, 68, 68, 0.1)',
              tension: 0.3,
              fill: true,
              borderWidth: 2
            }
          ]
        };
      case 'monthly':
        return monthlyData || {
          labels: [],
          datasets: [
            {
              label: 'Profit',
              data: [],
              borderColor: '#10B981',
              backgroundColor: 'rgba(16, 185, 129, 0.1)',
              tension: 0.3,
              fill: true,
              borderWidth: 2
            },
            {
              label: 'Loss',
              data: [],
              borderColor: '#EF4444',
              backgroundColor: 'rgba(239, 68, 68, 0.1)',
              tension: 0.3,
              fill: true,
              borderWidth: 2
            }
          ]
        };
      default:
        return dailyData;
    }
  };

  return (
    <>
    <div style={styles.header}>
        <h1 style={styles.headerTitle}>FINANCIAL REPORT</h1>
      </div>
    <div style={styles.card}>
       
      <div style={styles.cardHeader}>
        <h3 style={styles.cardTitle}>Profit & Loss</h3>
        <div style={styles.cardBadge}>
          {timeRange === 'daily' && 'Last 7 Days'}
          {timeRange === 'weekly' && 'Last 4 Weeks'}
          {timeRange === 'monthly' && 'Last 12 Months'}
        </div>
      </div>

      <div style={styles.filterContainer}>
        <button
          style={{ ...styles.filterButton, ...(timeRange === 'daily' && styles.activeFilter) }}
          onClick={() => handleTimeRangeChange('daily')}
          disabled={loading.daily}
        >
          {loading.daily ? 'Loading...' : 'Daily'}
        </button>
        <button
          style={{ ...styles.filterButton, ...(timeRange === 'weekly' && styles.activeFilter) }}
          onClick={() => handleTimeRangeChange('weekly')}
          disabled={loading.weekly}
        >
          {loading.weekly ? 'Loading...' : 'Weekly'}
        </button>
        <button
          style={{ ...styles.filterButton, ...(timeRange === 'monthly' && styles.activeFilter) }}
          onClick={() => handleTimeRangeChange('monthly')}
          disabled={loading.monthly}
        >
          {loading.monthly ? 'Loading...' : 'Monthly'}
        </button>
      </div>

      <div style={styles.chartContainer}>
        {loading[timeRange] ? (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
            Loading chart data...
          </div>
        ) : (
          <Line
            data={getChartData()}
            options={chartOptions}
          />
        )}
      </div>
    </div>
    </>
  );
};

export default Profitlossgraph;
