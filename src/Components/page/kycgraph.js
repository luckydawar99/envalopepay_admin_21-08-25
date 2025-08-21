import React, { useEffect, useState } from 'react';
import { Line } from 'react-chartjs-2';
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

const Kycgraph = () => {
  const token = secureLocalStorage.getItem("adminidtoken");
  const [kycType, setKycType] = useState('aadhaar');
  const [kycData, setKycData] = useState({
    labels: [],
    datasets: []
  });
  const [loading, setLoading] = useState(true);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth < 768;

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: isMobile ? 'bottom' : 'top',
        labels: {
          boxWidth: 12,
          padding: 20,
          font: {
            size: isMobile ? 10 : 12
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
        padding: 12,
        usePointStyle: true,
        callbacks: {
          label: function(context) {
            return `${context.dataset.label}: ${context.parsed.y}`;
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
            size: isMobile ? 10 : 12
          }
        }
      },
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0,0,0,0.05)'
        },
        ticks: {
          color: '#6B7280',
          precision: 0,
          font: {
            size: isMobile ? 10 : 12
          }
        }
      }
    },
    elements: {
      line: {
        tension: 0.4
      },
      point: {
        radius: isMobile ? 3 : 4,
        hoverRadius: isMobile ? 5 : 6
      }
    }
  };

  useEffect(() => {
    fetchKycData();
  }, [kycType]);

  const fetchKycData = async () => {
    setLoading(true);
    try {
      const options = {
        headers: {
          Authorization: `Bearer ${token}`
        },
      };
      const endpoint = kycType === 'aadhaar' 
        ? 'aadharKycGraph' 
        : 'panKycGraph';
      const response = await axios.get(
        `${process.env.REACT_APP_API_KEY}${endpoint}`,
        options
      );

      if (response.data.result && response.data.data) {
        const apiData = response.data.data;
        setKycData({
          labels: apiData.labels,
          datasets: [{
            label: kycType === 'aadhaar' ? 'Aadhaar KYC Completed' : 'PAN KYC Completed',
            data: apiData.datasets[0].data,
            borderColor: kycType === 'aadhaar' ? '#8B5CF6' : '#3B82F6',
            backgroundColor: kycType === 'aadhaar' 
              ? 'rgba(139, 92, 246, 0.2)' 
              : 'rgba(59, 130, 246, 0.2)',
            fill: true,
            borderWidth: 2,
            tension: 0.4,
            pointBackgroundColor: kycType === 'aadhaar' ? '#8B5CF6' : '#3B82F6',
          }]
        });
      }
    } catch (err) {
      console.error("Error fetching KYC data:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.dashboardContainer}>
      <div style={styles.gridContainer}>
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <h3 style={styles.cardTitle}>KYC Completion</h3>
            <div style={styles.cardBadge}>
              {kycType === 'aadhaar' ? 'Aadhaar' : 'PAN'}
            </div>
          </div>
          <div style={styles.filterContainer}>
            <button
              style={{ 
                ...styles.filterButton, 
                ...(kycType === 'aadhaar' && styles.activeFilter),
                fontSize: isMobile ? '12px' : '14px',
                padding: isMobile ? '6px 12px' : '8px 16px'
              }}
              onClick={() => setKycType('aadhaar')}
              disabled={loading}
            >
              Aadhaar
            </button>
            <button
              style={{ 
                ...styles.filterButton, 
                ...(kycType === 'pan' && styles.activeFilter),
                fontSize: isMobile ? '12px' : '14px',
                padding: isMobile ? '6px 12px' : '8px 16px'
              }}
              onClick={() => setKycType('pan')}
              disabled={loading}
            >
              PAN
            </button>
          </div>
          <div style={{...styles.chartContainer, height: isMobile ? '250px' : '300px'}}>
            {loading ? (
              <div style={styles.loadingContainer}>
                Loading chart data...
              </div>
            ) : (
              <Line
                data={kycData}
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

export default Kycgraph;