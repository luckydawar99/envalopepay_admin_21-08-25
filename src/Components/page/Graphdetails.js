import React from 'react';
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

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Graphdetails = () => {
  // Sample data
  const dailyLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const weeklyLabels = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
  const monthlyLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];

  // Chart data configurations
  const pnlData = {
    labels: dailyLabels,
    datasets: [
      {
        label: 'Profit',
        data: [3200, 2900, 4000, 3500, 4200, 3800, 4500],
        borderColor: '#4CAF50',
        backgroundColor: 'rgba(76, 175, 80, 0.1)',
        tension: 0.3,
        fill: true,
        borderWidth: 2
      },
      {
        label: 'Loss',
        data: [-800, -600, -1200, -900, -500, -700, -300],
        borderColor: '#F44336',
        backgroundColor: 'rgba(244, 67, 54, 0.1)',
        tension: 0.3,
        fill: true,
        borderWidth: 2
      }
    ]
  };

  const volumeData = {
    labels: weeklyLabels,
    datasets: [
      {
        label: 'Transaction Volume (in thousands)',
        data: [15, 22, 18, 25],
        backgroundColor: '#2196F3',
        borderColor: '#0b7dda',
        borderWidth: 1
      }
    ]
  };

  const userGrowthData = {
    labels: monthlyLabels,
    datasets: [
      {
        label: 'New Users',
        data: [1200, 1900, 2300, 2500, 2800, 3200],
        borderColor: '#9C27B0',
        backgroundColor: 'rgba(156, 39, 176, 0.1)',
        tension: 0.3,
        fill: true,
        borderWidth: 2
      }
    ]
  };

  const kycData = {
    labels: monthlyLabels,
    datasets: [
      {
        label: 'KYC Completion Rate (%)',
        data: [65, 72, 78, 82, 85, 88],
        borderColor: '#FF9800',
        backgroundColor: 'rgba(255, 152, 0, 0.1)',
        tension: 0.3,
        fill: true,
        borderWidth: 2
      }
    ]
  };

  // Common chart options
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          boxWidth: 12,
          padding: 20,
          font: {
            size: 12
          }
        }
      },
      tooltip: {
        backgroundColor: 'rgba(0,0,0,0.8)',
        titleFont: {
          size: 14
        },
        bodyFont: {
          size: 12
        },
        padding: 12,
        usePointStyle: true
      }
    },
    scales: {
      x: {
        grid: {
          display: false
        }
      },
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0,0,0,0.05)'
        }
      }
    },
    elements: {
      point: {
        radius: 4,
        hoverRadius: 6
      }
    }
  };

  return (
    <div style={styles.dashboardContainer}>
      <h1 style={styles.header}>FINANCIAL REPORT</h1>
      
      <div style={styles.gridContainer}>
        {/* P&L Chart */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Weekly Profit & Loss</h3>
          <div style={styles.chartContainer}>
            <Line 
              data={pnlData} 
              options={{
                ...chartOptions,
                plugins: {
                  ...chartOptions.plugins,
                  title: {
                    display: false
                  }
                }
              }} 
            />
          </div>
        </div>

        {/* Volume Trends */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Monthly Volume Trends</h3>
          <div style={styles.chartContainer}>
            <Bar 
              data={volumeData} 
              options={{
                ...chartOptions,
                plugins: {
                  ...chartOptions.plugins,
                  title: {
                    display: false
                  }
                }
              }} 
            />
          </div>
        </div>

        {/* User Growth */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>User Growth</h3>
          <div style={styles.chartContainer}>
            <Line 
              data={userGrowthData} 
              options={{
                ...chartOptions,
                plugins: {
                  ...chartOptions.plugins,
                  title: {
                    display: false
                  }
                }
              }} 
            />
          </div>
        </div>

        {/* KYC Rates */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>KYC Completion Rates</h3>
          <div style={styles.chartContainer}>
            <Line 
              data={kycData} 
              options={{
                ...chartOptions,
                plugins: {
                  ...chartOptions.plugins,
                  title: {
                    display: false
                  }
                },
                scales: {
                  y: {
                    min: 50,
                    max: 100
                  }
                }
              }} 
            />
          </div>
        </div>
      </div>
    </div>
  );
};

// Styles
const styles = {
  dashboardContainer: {
    padding: '24px',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    maxWidth: '1200px',
    margin: '0 auto',
    backgroundColor: '#f8f9fa'
  },
  header: {
    color: '#2c3e50',
    marginBottom: '32px',
    fontSize: '28px',
    fontWeight: '600',
    textAlign: 'center'
  },
  gridContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))',
    gap: '24px'
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    padding: '20px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
    ':hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 6px 16px rgba(0,0,0,0.12)'
    }
  },
  cardTitle: {
    color: '#34495e',
    marginTop: '0',
    marginBottom: '20px',
    fontSize: '18px',
    fontWeight: '600'
  },
  chartContainer: {
    height: '300px',
    position: 'relative'
  }
};

export default Graphdetails;