import React, { useEffect, useState } from 'react';
import { Line, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import axios from 'axios';
import secureLocalStorage from 'react-secure-storage';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const Usergrouthgraph = () => {
  const [activeFilter, setActiveFilter] = useState('daily');
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);
  
  let token = secureLocalStorage.getItem("adminidtoken");

  const userchartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
      tooltip: {
        mode: 'index',
        intersect: false,
      },
    },
    scales: {
      y: {
        beginAtZero: false,
        ticks: {
          callback: function (value) {
            return value.toLocaleString();
          }
        }
      },
    },
    interaction: {
      mode: 'nearest',
      axis: 'x',
      intersect: false
    },
  };

  // Sample data structure
  const sampleData = {
    daily: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [
        {
          label: 'New Users (Daily)',
          data: [120, 150, 180, 90, 200, 250, 180],
          borderColor: '#3B82F6',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          tension: 0.4,
          fill: true,
          borderWidth: 2,
          pointBackgroundColor: '#3B82F6',
          pointRadius: 4,
          pointHoverRadius: 6
        },
        {
          label: 'Active Users (Daily)',
          data: [850, 870, 890, 910, 930, 950, 980],
          borderColor: '#10B981',
          backgroundColor: 'rgba(16, 185, 129, 0.1)',
          tension: 0.4,
          fill: true,
          borderWidth: 2,
          pointBackgroundColor: '#10B981',
          pointRadius: 4,
          pointHoverRadius: 6
        }
      ]
    },
    weekly: {
      labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
      datasets: [
        {
          label: 'New Users (Weekly)',
          data: [750, 850, 920, 980],
          borderColor: '#3B82F6',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          tension: 0.4,
          fill: true,
          borderWidth: 2,
          pointBackgroundColor: '#3B82F6',
          pointRadius: 4,
          pointHoverRadius: 6
        },
        {
          label: 'Active Users (Weekly)',
          data: [5800, 6100, 6500, 6900],
          borderColor: '#10B981',
          backgroundColor: 'rgba(16, 185, 129, 0.1)',
          tension: 0.4,
          fill: true,
          borderWidth: 2,
          pointBackgroundColor: '#10B981',
          pointRadius: 4,
          pointHoverRadius: 6
        }
      ]
    },
    monthly: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      datasets: [
        {
          label: 'New Users',
          data: [1250, 1350, 1420, 1580, 1720, 1850, 2100, 2350, 2600, 2850, 3100, 3500],
          borderColor: '#3B82F6',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          tension: 0.4,
          fill: true,
          borderWidth: 2,
          pointBackgroundColor: '#3B82F6',
          pointRadius: 4,
          pointHoverRadius: 6
        },
        {
          label: 'Active Users',
          data: [8500, 8700, 8900, 9100, 9300, 9500, 9800, 10100, 10500, 10800, 11200, 12000],
          borderColor: '#10B981',
          backgroundColor: 'rgba(16, 185, 129, 0.1)',
          tension: 0.4,
          fill: true,
          borderWidth: 2,
          pointBackgroundColor: '#10B981',
          pointRadius: 4,
          pointHoverRadius: 6
        }
      ]
    }
  };

  // Fetch data based on filter
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // In a real app, you would make different API calls based on the filter
        // For now, we're using sample data
        let endpoint = '';
        let data = null;
        
        switch(activeFilter) {
          case 'daily':
            endpoint = 'dailyUserGrowthGraph';
            // Simulate API call
            data = await fetchDailyData();
            break;
          case 'weekly':
            endpoint = 'weeklyUserGrowthGraph';
            // Simulate API call
            data = await fetchWeeklyData();
            break;
          case 'monthly':
            endpoint = 'monthlyUserGrowthGraph';
            // Simulate API call
            data = await fetchMonthlyData();
            break;
          default:
            data = sampleData.daily;
        }
        
        // If API returns data, use that, otherwise fall back to sample data
        setChartData(data || sampleData[activeFilter]);
      } catch (error) {
        console.error("Error fetching data:", error);
        // Fall back to sample data if API fails
        setChartData(sampleData[activeFilter]);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, [activeFilter]);

  const fetchDailyData = async () => {
    const options = {
      headers: {
        Authorization: `Bearer ${token}`
      },
    };
    try {
      const response = await axios.get(`${process.env.REACT_APP_API_KEY}dailyUserGrowthGraph`, options);
      const processedData = processApiResponse(response.data.data, 'daily');
      return processedData;
    } catch (err) {
      console.error("Error fetching daily data:", err);
      return null;
    }
  };

  const fetchWeeklyData = async () => {
    const options = {
      headers: {
        Authorization: `Bearer ${token}`
      },
    };
    try {
      const response = await axios.get(`${process.env.REACT_APP_API_KEY}weeklyUserGrowthGraph`, options);
      const processedData = processApiResponse(response.data.data, 'weekly');
      return processedData;
    } catch (err) {
      console.error("Error fetching weekly data:", err);
      return null;
    }
  };

  const fetchMonthlyData = async () => {
    const options = {
      headers: {
        Authorization: `Bearer ${token}`
      },
    };
    try {
      const response = await axios.get(`${process.env.REACT_APP_API_KEY}monthlyUserGrowthGraph`, options);
      const processedData = processApiResponse(response.data.data, 'monthly');
      return processedData;
    } catch (err) {
      console.error("Error fetching monthly data:", err);
      return null;
    }
  };

  const processApiResponse = (apiData, type) => {
    if (!apiData) return null;
        let labels = [];
    let newUsersData = [];
    let activeUsersData = [];
    
    if (type === 'daily') {
      // Process daily data
      apiData.forEach(item => {
        labels.push(item.day);
        newUsersData.push(item.newUsers);
        activeUsersData.push(item.activeUsers);
      });
    } else if (type === 'weekly') {
      // Process weekly data
      apiData.forEach(item => {
        labels.push(`Week ${item.weekNumber}`);
        newUsersData.push(item.newUsers);
        activeUsersData.push(item.activeUsers);
      });
    } else if (type === 'monthly') {
      // Process monthly data
      apiData.forEach(item => {
        labels.push(item.month);
        newUsersData.push(item.newUsers);
        activeUsersData.push(item.activeUsers);
      });
    }
    
    return {
      labels,
      datasets: [
        {
          label: type === 'daily' ? 'New Users (Daily)' : 
                 type === 'weekly' ? 'New Users (Weekly)' : 'New Users',
          data: newUsersData,
          borderColor: '#3B82F6',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          tension: 0.4,
          fill: true,
          borderWidth: 2,
          pointBackgroundColor: '#3B82F6',
          pointRadius: 4,
          pointHoverRadius: 6
        },
        {
          label: type === 'daily' ? 'Active Users (Daily)' : 
                 type === 'weekly' ? 'Active Users (Weekly)' : 'Active Users',
          data: activeUsersData,
          borderColor: '#10B981',
          backgroundColor: 'rgba(16, 185, 129, 0.1)',
          tension: 0.4,
          fill: true,
          borderWidth: 2,
          pointBackgroundColor: '#10B981',
          pointRadius: 4,
          pointHoverRadius: 6
        }
      ]
    };
  };

  return (
    <div style={styles.dashboardContainer}>
      <div style={styles.gridContainer}>
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <h3 style={styles.cardTitle}>User Growth</h3>
            <div style={styles.cardBadge}>
              {activeFilter === 'daily' ? 'Last 7 Days' : 
               activeFilter === 'weekly' ? 'Last 4 Weeks' : 'Last 12 Months'}
            </div>
          </div>
          
          <div style={styles.filterContainer}>
            <button 
              style={activeFilter === 'daily' ? {...styles.filterButton, ...styles.activeFilter} : styles.filterButton}
              onClick={() => setActiveFilter('daily')}
            >
              Daily
            </button>
            <button 
              style={activeFilter === 'weekly' ? {...styles.filterButton, ...styles.activeFilter} : styles.filterButton}
              onClick={() => setActiveFilter('weekly')}
            >
              Weekly
            </button>
            <button 
              style={activeFilter === 'monthly' ? {...styles.filterButton, ...styles.activeFilter} : styles.filterButton}
              onClick={() => setActiveFilter('monthly')}
            >
              Monthly
            </button>
          </div>
          
          <div style={styles.chartContainer}>
            {loading ? (
              <div style={styles.loadingContainer}>Loading chart data...</div>
            ) : chartData ? (
              <Line
                data={chartData}
                options={userchartOptions}
              />
            ) : (
              <div style={styles.errorContainer}>Failed to load chart data</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Styles
const styles = {
  dashboardContainer: {
    padding: '20px',
  },
  gridContainer: {
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: '20px',
  },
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
    position: 'relative',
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
    transition: 'all 0.3s ease',
  },
  activeFilter: {
    backgroundColor: '#3B82F6',
    color: 'white',
    border: '1px solid #3B82F6',
  },
  loadingContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    color: '#6B7280',
  },
  errorContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    color: '#EF4444',
  },
};

export default Usergrouthgraph;
