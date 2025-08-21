import React, { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  BarElement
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
  Filler,
  BarElement
);

const Transactionvolumegraph = () => {
  const [volumeData, setVolumeData] = useState({
    labels: [],
    datasets: [
      {
        label: 'Transaction Volume',
        data: [],
        backgroundColor: '#3B82F6',
        borderColor: '#2563EB',
        borderWidth: 1
      }
    ]
  });
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('daily');
  const token = secureLocalStorage.getItem("adminidtoken");
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth < 768;
  const isTablet = windowWidth >= 768 && windowWidth < 1024;

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: isMobile ? 'bottom' : 'top',
        labels: {
          boxWidth: 12,
          padding: isMobile ? 10 : 20,
          font: {
            size: isMobile ? 10 : isTablet ? 11 : 12
          },
          usePointStyle: true
        }
      },
      tooltip: {
        backgroundColor: 'rgba(0,0,0,0.9)',
        titleFont: {
          size: isMobile ? 12 : 14,
          weight: 'bold'
        },
        bodyFont: {
          size: isMobile ? 10 : 12
        },
        padding: isMobile ? 8 : 12,
        usePointStyle: true,
        callbacks: {
          label: function(context) {
            return `${context.dataset.label}: ₹${context.raw.toLocaleString()}`;
          }
        }
      }
    },
    scales: {
      x: {
        grid: {
          display: false
        },
        ticks: {
          color: '#6B7280',
          font: {
            size: isMobile ? 10 : isTablet ? 11 : 12
          },
          maxRotation: isMobile ? 45 : 0,
          autoSkip: true,
          maxTicksLimit: isMobile ? 5 : 10
        }
      },
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0,0,0,0.05)'
        },
        ticks: {
          color: '#6B7280',
          font: {
            size: isMobile ? 10 : isTablet ? 11 : 12
          },
          callback: function(value) {
            if (value >= 1000000) {
              return '₹' + (value / 1000000).toFixed(1) + 'M';
            }
            if (value >= 1000) {
              return '₹' + (value / 1000).toFixed(1) + 'K';
            }
            return '₹' + value;
          }
        }
      }
    },
    elements: {
      bar: {
        borderRadius: 4,
        borderWidth: isMobile ? 0.5 : 1
      }
    }
  };

  useEffect(() => {
    fetchTransactionData();
  }, [timeRange]);

  const fetchTransactionData = async () => {
    setLoading(true);
    try {
      const options = {
        headers: {
          Authorization: `Bearer ${token}`
        },
      };
      
      const endpoint = timeRange === 'weekly' 
        ? 'transactionVolumeGraph' 
        : 'dailyTransactionVolumeGraph';
      
      const response = await axios.get(
        `${process.env.REACT_APP_API_KEY}${endpoint}`,
        options
      );

      if (response.data.result && response.data.data) {
        const apiData = response.data.data;
        setVolumeData({
          labels: apiData.labels,
          datasets: apiData.datasets.map(dataset => ({
            ...dataset,
            borderRadius: 4,
            borderWidth: isMobile ? 0.5 : 1
          }))
        });
      }
    } catch (err) {
      console.error("Error fetching transaction data:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.dashboardContainer}>
      <div style={styles.gridContainer}>
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <h3 style={styles.cardTitle}>Transaction Volume</h3>
            <div style={styles.cardBadge}>
              {timeRange === 'daily' ? 'Last 7 Days' : 'Current Month'}
            </div>
          </div>

          <div style={styles.filterContainer}>
            <button
              style={{ 
                ...styles.filterButton, 
                ...(timeRange === 'daily' && styles.activeFilter),
                padding: isMobile ? '6px 12px' : '8px 16px',
                fontSize: isMobile ? '12px' : '14px'
              }}
              onClick={() => setTimeRange('daily')}
              disabled={loading}
            >
              Daily
            </button>
            <button
              style={{ 
                ...styles.filterButton, 
                ...(timeRange === 'weekly' && styles.activeFilter),
                padding: isMobile ? '6px 12px' : '8px 16px',
                fontSize: isMobile ? '12px' : '14px'
              }}
              onClick={() => setTimeRange('weekly')}
              disabled={loading}
            >
              Weekly
            </button>
          </div>

          <div style={{...styles.chartContainer, height: isMobile ? '250px' : isTablet ? '350px' : '400px'}}>
            {loading ? (
              <div style={styles.loadingContainer}>
                Loading chart data...
              </div>
            ) : (
              <Bar
                data={volumeData}
                options={chartOptions}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  dashboardContainer: {
    // padding: '20px',
    boxSizing: 'border-box',
    width: '100%',
    maxWidth: '1200px',
    margin: '0 auto'
  },
  gridContainer: {
    display: 'grid',
    gap: '20px',
    width: '100%'
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: '10px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    padding: '20px',
    margin: '20px 0',
    width: '100%',
    boxSizing: 'border-box'
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
    flexWrap: 'wrap',
    gap: '10px'
  },
  cardTitle: {
    fontSize: 'clamp(16px, 2vw, 18px)',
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
    whiteSpace: 'nowrap'
  },
  chartContainer: {
    position: 'relative',
    width: '100%',
    minHeight: '250px'
  },
  filterContainer: {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px',
    flexWrap: 'wrap'
  },
  filterButton: {
    borderRadius: '6px',
    border: '1px solid #E5E7EB',
    backgroundColor: '#F9FAFB',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    whiteSpace: 'nowrap',
    '&:hover': {
      backgroundColor: '#E5E7EB'
    }
  },
  activeFilter: {
    backgroundColor: '#3B82F6',
    color: 'white',
    border: '1px solid #3B82F6',
    '&:hover': {
      backgroundColor: '#2563EB'
    }
  },
  loadingContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    color: '#6B7280',
    fontSize: '14px'
  },
};

export default Transactionvolumegraph;