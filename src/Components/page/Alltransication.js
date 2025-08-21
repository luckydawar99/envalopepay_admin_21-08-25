import React, { useEffect, useState } from "react";
import "../sidebar.css";
import { Link } from "react-router-dom";
import axios from "axios";
import secureLocalStorage from "react-secure-storage";
import Pagination from "react-js-pagination";
import { DateRangePicker } from 'rsuite';
import ClipLoader from "react-spinners/ClipLoader";
import * as XLSX from 'xlsx';
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { Modal, Button } from "react-bootstrap";
import { FaTimes } from "react-icons/fa";
import Slider from '@mui/material/Slider';
import { styled } from '@mui/material/styles';

const CustomSlider = styled(Slider)({
  color: '#3a8589',
  height: 8,
  '& .MuiSlider-track': {
    border: 'none',
  },
  '& .MuiSlider-thumb': {
    height: 24,
    width: 24,
    backgroundColor: '#fff',
    border: '2px solid currentColor',
    '&:focus, &:hover, &.Mui-active, &.Mui-focusVisible': {
      boxShadow: 'inherit',
    },
    '&:before': {
      display: 'none',
    },
  },
  '& .MuiSlider-valueLabel': {
    lineHeight: 1.2,
    fontSize: 12,
    background: 'unset',
    padding: 0,
    width: 32,
    height: 32,
    borderRadius: '50% 50% 50% 0',
    backgroundColor: '#3a8589',
    transformOrigin: 'bottom left',
    transform: 'translate(50%, -100%) rotate(-45deg) scale(0)',
    '&:before': { display: 'none' },
    '&.MuiSlider-valueLabelOpen': {
      transform: 'translate(50%, -100%) rotate(-45deg) scale(1)',
    },
    '& > *': {
      transform: 'rotate(45deg)',
    },
  },
});

const Alltransication = () => {
  const [valueof, setvalueof] = useState();
  const [transactionList, setTransactionList] = useState([]);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [filteredCategoryList, setFilteredCategoryList] = useState([]);
  const [customerlist, setCustomerList] = useState([]);
  const [dateRange, setDateRange] = useState([null, null]);
  const [minAmount, setMinAmount] = useState(0);
  const [maxAmount, setMaxAmount] = useState(1000000);
  const [sliderValue, setSliderValue] = useState([0, 1000000]);
  const [dataofwithdraw, setdataofwithdraw] = useState();
  const [count, setCount] = useState();
  const [activePage, setActivePage] = useState(1);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [downloadType, setDownloadType] = useState('csv');
  const [customerdata, setCustomerData] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const customeridd = secureLocalStorage.getItem("customerid");
  const token = secureLocalStorage.getItem("adminidtoken");

  console.log("dataofwithdraw", dataofwithdraw)


  // Export to CSV
  const exportToCSV = () => {
    try {
      const users = filteredCategoryList || [];
      if (users.length === 0) {
        alert("No user data available to export");
        return;
      }

      const headers = [
        "referenceTransactionId", "transactionType",
        "paymentMode", "transactionStatus", "payeeName", "payeeEmail", "payeePaymentId",
        "userName", "userEmail", "userPhone", "amount"

      ];

      const csvRows = [
        headers.join(','),
        ...users.map(row =>
          headers.map(field =>
            `"${String(row[field] || '').replace(/"/g, '""')}"`
          ).join(',')
        )
      ];

      const csvContent = csvRows.join('\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Transaction_export${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('CSV Export Error:', error);
      alert('CSV export failed');
    }
  };

  // Export to Excel
  const exportToExcel = () => {
    try {
      const users = filteredCategoryList || [];
      if (users.length === 0) {
        alert("No user data available to export");
        return;
      }

      const selectedFields = users.map(user => ({
        referenceTransactionId: user.referenceTransactionId,
        transactionType: user.transactionType,
        paymentMode: user.paymentMode,
        transactionStatus: user.transactionStatus,
        payeeName: user.payeeName,
        payeeEmail: user.payeeEmail,
        payeePaymentId: user.payeePaymentId,
        userName: user.userName,
        userEmail: user.userEmail,
        userPhone: user.userPhone,
        amount: user.amount

      }));

      // Create worksheet with only the selected fields
      const worksheet = XLSX.utils.json_to_sheet(selectedFields);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, 'Users');

      // Download Excel file
      XLSX.writeFile(workbook, `Transaction_export${new Date().toISOString().slice(0, 10)}.xlsx`);
    } catch (error) {
      console.error('Excel Export Error:', error);
      alert('Excel export failed');
    }
  };

  // Export to PDF
  const exportToPDF = () => {
    try {
      const users = filteredCategoryList || [];
      if (users.length === 0) {
        alert("No user data available to export");
        return;
      }

      // Initialize PDF
      const doc = new jsPDF({
        orientation: "landscape",
        unit: "mm"
      });
      doc.setFontSize(16);
      doc.text('Role List Data Export', 14, 15);

      const headers = ["referenceTransactionId", "transactionType",
        "paymentMode", "transactionStatus", "payeeName", "payeeEmail", "payeePaymentId",
        "userName", "userEmail", "userPhone", "amount"
      ];

      const bodyData = users.map(row =>
        headers.map(header =>
          row[header] === null || row[header] === undefined
            ? ''
            : String(row[header])
        )
      );

      // Add table
      autoTable(doc, {
        head: [headers],
        body: bodyData,
        startY: 20,
        margin: { left: 10, right: 10 },
        styles: {
          fontSize: 8,
          cellPadding: 2,
          overflow: 'linebreak',
          halign: 'left'
        },
        headStyles: {
          fillColor: [41, 128, 185],
          textColor: 255,
          fontStyle: 'bold'
        },
        columnStyles: {
          0: { cellWidth: 'auto' },
          1: { cellWidth: 'auto' }
        },
        didDrawPage: function (data) {
          const pageCount = doc.internal.getNumberOfPages();
          doc.setFontSize(10);
          doc.text(
            `Page ${data.pageNumber} of ${pageCount}`,
            data.settings.margin.left,
            doc.internal.pageSize.height - 10
          );
        }
      });

      doc.save(`Transaction_export${new Date().toISOString().slice(0, 10)}.pdf`);
    } catch (error) {
      console.error('PDF Export Error:', error);
      alert('PDF export failed: ' + error.message);
    }
  };

  const handleDownload = () => {
    if (!filteredCategoryList?.length) {
      alert('No data available to export');
      return;
    }

    switch (downloadType) {
      case 'csv': exportToCSV(); break;
      case 'excel': exportToExcel(); break;
      case 'pdf': exportToPDF(); break;
      default: exportToCSV();
    }
  };

  const handleSliderChange = (event, newValue) => {
    setSliderValue(newValue);
  };

  const handleSliderCommit = (event, newValue) => {
    setMinAmount(newValue[0]);
    setMaxAmount(newValue[1]);
    setActivePage(1);
  };



  // Transaction details
  const handleViewClick = (customerId) => {
    setLoading(true);
    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    };

    axios
      .get(`${process.env.REACT_APP_API_KEY}transactionHistory/get/${customerId}`, options)
      .then((res) => {
        setCustomerData(res?.data?.data);
        setShowModal(true); // Show modal immediately after data is fetched
      })
      .catch((error) => {
        console.error("Error fetching transaction data:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setCustomerData(null);
  };



  useEffect(() => {
    setActivePage(1);
  }, [statusFilter, search, dateRange, minAmount, maxAmount]);

  useEffect(() => {
    getTransactionList();
  }, [statusFilter, search, dateRange, activePage, itemsPerPage, minAmount, maxAmount]);

  const getTransactionList = () => {
    setIsLoading(true);
    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    const [start, end] = dateRange;
    const params = new URLSearchParams({
      userId: '',
    status: statusFilter === 'ALL' ? '' : statusFilter,
      searchValue: search || '',
      minAmount: minAmount?.toString() || '0',
      maxAmount: maxAmount?.toString() || '0',
      pageNumber: (activePage - 1).toString(),
      pageSize: itemsPerPage.toString(),
    });
    if (start && end) {
      params.append('startDate', start);
      params.append('endDate', end);
    }
    const url = `${process.env.REACT_APP_API_KEY}transactionHistory/getByFilter?${params.toString()}`;
    axios
      .get(url, options)
      .then((res) => {
        const transactions = res?.data?.data?.content || [];
        setCount(res?.data?.data?.totalElements || 0);
        setTransactionList(transactions);
        setFilteredCategoryList(transactions);
        setCustomerList(transactions);
      })
      .catch((error) => {
        console.error('Error fetching transaction data', error);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const valueLabelFormat = (value) => {
    if (value >= 1000) {
      return `${(value / 1000).toFixed(value % 1000 !== 0 ? 1 : 0)}k`;
    }
    return value;
  };

  const renderProductData = (data, index) => {
    const adjustedIndex = (activePage - 1) * itemsPerPage + index + 1;
    return (
      <tr>
        <td>{adjustedIndex}</td>
        <td className="text-center">
          <Link

            onClick={() => handleViewClick(data?.id)}

            className="title-color hover-c1 d-flex align-items-center gap-10"
          >
            {
              data?.profileImageUrl ? (
                data?.profileImageUrl.startsWith('http') ? (
                  <img
                    className="avatar rounded-circle "

                    width={40}
                    src={data?.profileImageUrl}
                    alt="User Profile"
                  />
                )
                  : (
                    <img
                      className="avatar rounded-circle "

                      width={40}

                      src={
                        `${process.env.REACT_APP_IMG_URL}` + data?.profileImageUrl
                      }
                    />
                  )
              ) : (
                <img
                  className="avatar rounded-circle "
                  width={40}
                  src="./images.png"
                  alt="Default Profile"
                />
              )
            }
          </Link>
        </td>


        <td className="text-center">{data?.holderName || "N/A"}</td>
        <td className="text-center">{data?.transactionId}</td>
        <td className="text-center">₹{data?.amount}</td>
        <td className="text-center">{data?.paymentMode || "N/A"}</td>


        <td className="text-center">{data?.type || "N/A"}</td>
        <td className="text-center">{data?.reference || "N/A"}</td>
        <td className="text-center">{data?.senderId || "N/A"}</td>
        <td className="text-center">{data?.charge || "N/A"}</td>
        <td className="text-center">{data?.gst || "N/A"}</td>
        <td className="text-center">{data?.additionalCharge || "0"}</td>
        <td className="text-center">{data?.accountNumber || "N/A"}</td>
        <td className="text-center">{data?.ifsc || "N/A"}</td>
        <td className="text-center">{data?.beneficiaryName.slice(0,20) || "N/A"}</td>
        <td className="text-center">{data?.beneficiaryId || "N/A"}</td>
        <td className="text-center">{data?.payoutMessage.slice(0,20) || "N/A"}</td>
        <td className="text-center">{data?.collectionId || "N/A"}</td>

        {/* <td className="text-center">{data?.referenceTransactionId}</td> */}
        <td className="text-center">
          {data?.createdAt
            ? new Date(data?.createdAt).toLocaleString()
            : "-"}
        </td>
        <td className="text-center">{data?.message.slice(0,20) || "N/A"}</td>

        <td className="text-center">


          {data?.transactionStatus == "SUCCESS" ? (
            <label className="badge badge-soft-success">{data?.status}</label>
          ) : (
            <label className="badge badge-soft-danger">{data?.status}</label>
          )}
        </td>

        <td>
          <div className="d-flex justify-content-center gap-2">
            <button
              onClick={() => handleViewClick(data?.id)}
              title="View"
              className="btn btn-outline-info btn-sm square-btn"
              disabled={loading}
            >
              {loading ? (
                <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
              ) : (
                <i className="fa fa-eye" aria-hidden="true"></i>
              )}
            </button>
          </div>
          <form>
            <input
              type="hidden"
              name="_token"
              defaultValue="5201ifIgVXHshEaS9xR5L76fdJ1eBw8H5dYCuDvv"
              autoComplete="off"
            />
            <input type="hidden" name="_method" defaultValue="delete" />
          </form>
        </td>
      </tr>
    );
  };

  const handlePageChange = (pageNumber) => {
    setActivePage(pageNumber);
  };

  const handleStatusFilterChange = (event) => {
    setStatusFilter(event.target.value);
    setActivePage(1);
  };
  return (
    <div>
      <div
        className="container row"
        style={{ paddingLeft: "0px", paddingRight: "0px", marginLeft: "0px" }}
      >
        <div className="col-lg-3 col-md-4">{/* <Sidebarr /> */}</div>

        <div className="col-lg-9 col-md-8" style={{ marginTop: "94px" }}>
          <div className="mt-3 mb-5">
            <h2 className="h1 mb-0 text-capitalize d-flex align-items-center gap-2">
              <img
                width={20}
                src="https://6valley.6amtech.com/public/assets/back-end/img/withdraw-icon.png"
                alt=""
              />
              All Transaction
              <span className="badge badge-soft-dark radius-50">{count}</span>

            </h2>
          </div>
          <div className="row mb-5">
            <div className="col-md-12">
              <div className="card">
                <div className="px-3 py-3">
                  {/* First Row with 3 columns */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', marginBottom: '15px' }}>
                    {/* Search Column */}
                    <div style={{ flex: '1 1 300px', maxWidth: '100%' }}>
                      <div className="input-group input-group-merge input-group-custom">
                        <div className="input-group-prepend">
                          <div className="input-group-text">
                            <i className="fa fa-search" aria-hidden="true"></i>
                          </div>
                        </div>
                        <input
                          value={search}
                          onChange={(e) => setSearch(e.target.value)}
                          type="search"
                          name="searchValue"
                          className="form-control"
                          placeholder="Search here......"
                          aria-label="Search orders"
                        />
                        <button
                          type="button"
                          className="btn btn--primary"
                          onClick={getTransactionList}
                        >
                          Search
                        </button>
                      </div>
                    </div>

                    {/* Date Picker Column */}
                    <div style={{ flex: '1 1 250px', maxWidth: '100%' }}>
                      <DateRangePicker
                        onChange={(range) => {
                          if (range && Array.isArray(range)) {
                            const [start, end] = range;

                            const isValidStart = start instanceof Date && !isNaN(start);
                            const isValidEnd = end instanceof Date && !isNaN(end);

                            if (isValidStart && isValidEnd) {
                              const formatDate = (date) =>
                                date.getFullYear() +
                                '-' +
                                String(date.getMonth() + 1).padStart(2, '0') +
                                '-' +
                                String(date.getDate()).padStart(2, '0');

                              const startFormatted = formatDate(start);
                              const endFormatted = formatDate(end);
                              setDateRange([startFormatted, endFormatted]);
                            } else {
                              setDateRange([null, null]);
                            }
                          } else {
                            setDateRange([null, null]);
                          }
                        }}
                      />
                    </div>

                    {/* Amount Filter Column */}
                    <div style={{ flex: '1 1 200px', maxWidth: '100%', padding: '0 8px' }}>
                      <CustomSlider
                        value={sliderValue}
                        onChange={handleSliderChange}
                        onChangeCommitted={handleSliderCommit}
                        valueLabelDisplay="auto"
                        valueLabelFormat={valueLabelFormat}
                        min={0}
                        max={1000000}
                        step={500}
                        aria-labelledby="range-slider"
                      />
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '-8px' }}>
                        <span>0</span>
                        <span>1M</span>
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', alignItems: 'center' }}>
                    <div style={{ flex: '1 1 200px', maxWidth: '100%' }}>
                      <span>STATUS</span>
                      <select
                        className="form-control"
                        value={statusFilter}
                        onChange={handleStatusFilterChange}
                        style={{ width: '100%', padding: '8px', borderRadius: '4px', marginTop: '5px' }}
                      >
                        <option value="ALL">ALL</option>
                        <option value="SUCCESS">SUCCESS</option>
                        <option value="PENDING">PENDING</option>
                        <option value="FAILED">FAILED</option>
                      </select>
                    </div>

                    <div style={{ flex: '1 1 200px', maxWidth: '100%' }}>
                      <span>CSV/EXCEL/PDF</span>
                      <select
                        value={downloadType}
                        onChange={(e) => setDownloadType(e.target.value)}
                        style={{
                          width: '100%',
                          padding: '8px 15px',
                          borderRadius: '4px',
                          border: '1px solid #ddd',
                          backgroundColor: '#fff',
                          fontSize: '14px',
                          cursor: 'pointer'
                        }}
                      >
                        <option value="csv">CSV</option>
                        <option value="excel">Excel</option>
                        <option value="pdf">PDF</option>
                      </select>
                    </div>

                    <div style={{ flex: '1 1 200px', maxWidth: '100%', display: 'flex', flexDirection: "column", justifyContent: 'flex-end' }}>
                      <span>DOWNLOAD</span>
                      <button
                        onClick={handleDownload}
                        style={{
                          padding: '8px 20px',
                          backgroundColor: '#2980b9',
                          color: 'white',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          fontSize: '14px',
                          fontWeight: '600',
                          transition: 'all 0.3s ease',
                          whiteSpace: 'nowrap',
                          textAlign: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <svg
                          style={{
                            width: '16px',
                            height: '16px',
                            fill: 'currentColor'
                          }}
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 512 512"
                        >
                          <path d="M288 32c0-17.7-14.3-32-32-32s-32 14.3-32 32V274.7l-73.4-73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l128 128c12.5 12.5 32.8 12.5 45.3 0l128-128c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L288 274.7V32zM64 352c-35.3 0-64 28.7-64 64v32c0 35.3 28.7 64 64 64H448c35.3 0 64-28.7 64-64V416c0-35.3-28.7-64-64-64H346.5l-45.3 45.3c-25 25-65.5 25-90.5 0L165.5 352H64zm368 56a24 24 0 1 1 0 48 24 24 0 1 1 0-48z" />
                        </svg>
                        Download Data
                      </button>
                    </div>
                  </div>
                </div>


                {isLoading ? (
                  <div className="d-flex justify-content-center align-items-center p-5">
                    <ClipLoader
                      visible={true}
                      height="80"
                      width="80"
                      ariaLabel="magnifying-glass-loading"
                      wrapperStyle={{}}
                      wrapperClass="magnifying-glass-wrapper"
                      color="#36d7b7" size={50}
                    />
                  </div>

                ) : (
                  <div className="table-responsive">
                    {filteredCategoryList?.length > 0 ? (
                      <table
                        id="datatable"
                        style={{ textAlign: "left" }}
                        className="table table-hover table-borderless table-thead-bordered table-nowrap table-align-middle card-table w-100"
                      >
                        <thead className="thead-light thead-50 text-capitalize">
                          <tr>
                            <th>SL</th>
                            <th>Pay Profile</th>
                            <th>User Name</th>
                            <th>Transaction Id</th>
                            <th>Amount + fees</th>
                            <th>Payment Mode</th>
                            <th>Transaction Type</th>
                            <th>Reference Transaction Id</th>
                            <th>Sender Id</th>
                            <th>Charge</th>
                            <th>GST</th>
                            <th>Additional Charge</th>
                            <th>Account Number</th>
                            <th>IFSC</th>
                            <th>Beneficiary Name</th>
                            <th>Beneficiary Id</th>
                            <th>Payout Message</th>
                            <th>Collection Id</th>
                            <th>Payment time</th>
                            <th>Message</th>
                            <th className="text-center">Status</th>
                            <th className="text-center">View</th>

                          </tr>
                        </thead>
                        <tbody>
                          {filteredCategoryList?.map((dataofwithdraw, index) =>
                            renderProductData(dataofwithdraw, index)
                          )}

                        </tbody>
                      </table>
                    ) : (
                      <div class="text-center p-4">
                        <img
                          class="mb-3 w-160"
                          src="https://6valley.6amtech.com/public/assets/back-end/img/empty-state-icon/default.png"
                          alt="Image Description"
                        />
                        <p class="mb-0 order-stats__subtitle">No product found</p>
                      </div>
                    )}
                    <div className="d-flex justify-content-center mt-4">
                      {count > itemsPerPage && (
                        <Pagination
                          activePage={activePage}
                          itemsCountPerPage={itemsPerPage}
                          totalItemsCount={count}
                          pageRangeDisplayed={5}
                          onChange={handlePageChange}
                          itemClass="page-item"
                          linkClass="page-link"
                        />
                      )}
                    </div>
                  </div>
                )}
                <div className="table-responsive mt-4">
                  <div className="px-4 d-flex justify-content-center justify-content-md-end"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>



      <Modal show={showModal} onHide={handleCloseModal} size="lg" centered>
        <Modal.Header className="border-0 pb-0">

          <Modal.Title>
            <div className="d-flex align-items-center gap-3">
              <div className="bg-opacity-10 p-2 rounded-circle">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-credit-card text-primary">
                  <rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect>
                  <line x1="1" y1="10" x2="23" y2="10"></line>
                </svg>
              </div>
              <h5 className="mb-0 fw-semibold">Transaction Details</h5>
            </div>
          </Modal.Title>
          <FaTimes onClick={handleCloseModal} style={{ cursor: "pointer", fontSize: "20px" }} />
        </Modal.Header>

      <Modal.Body className="pt-0">
  {customerdata ? (
    <div className="bg-light rounded-3 p-4">
      {/* Profile and Amount Section */}
      <div className="d-flex flex-column flex-md-row align-items-center gap-4 mb-4 pb-3 border-bottom">
        <div className="position-relative">
          <img
            src={customerdata?.profileImageUrl?.startsWith('http')
              ? customerdata.profileImageUrl
              : `${process.env.REACT_APP_IMG_URL}${customerdata.profileImageUrl}`}
            alt="Profile"
            className="rounded-circle border border-3 border-white shadow-sm"
            width={80}
            height={80}
            onError={(e) => {
              e.target.src = 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png';
              e.target.onerror = null;
            }}
          />
          <span className={`position-absolute bottom-0 end-0 p-1 rounded-circle border border-2 border-white ${customerdata?.status === 'SUCCESS' ? 'bg-success' : 'bg-danger'}`} style={{ width: '15px', height: '15px' }}></span>
        </div>

        <div className="text-center text-md-start">
          <h5 className="mb-1 fw-semibold">{customerdata?.holderName || "N/A"}</h5>
          <div className="d-flex align-items-center justify-content-center justify-content-md-start gap-2">
            <span className={`badge ${customerdata?.status === 'SUCCESS' ? 'success' : customerdata?.status === 'PENDING' ? 'warning' : 'danger'} bg-opacity-10 text-${customerdata?.status === 'SUCCESS' ? 'success' : customerdata?.status === 'PENDING' ? 'warning' : 'danger'} px-3 py-2 fw-semibold`}>
              {customerdata?.status || "N/A"}
            </span>
            <span className="fs-5 fw-bold text-dark">
              {customerdata?.amount ? `₹${customerdata.amount}` : "N/A"}
            </span>
          </div>
        </div>
      </div>

      {/* Transaction Details Grid */}
      <div className="row g-3">
        <DetailItem label="Transaction ID" value={customerdata?.transactionId} />
        <DetailItem label="Reference ID" value={customerdata?.reference} />
        <DetailItem label="Collection ID" value={customerdata?.collectionId} />
        <DetailItem label="Date & Time" value={customerdata?.createdAt ? new Date(customerdata.createdAt).toLocaleString() : "N/A"} />
        <DetailItem label="Payment Method" value={customerdata?.paymentMode || "N/A"} />
        <DetailItem label="Transaction Type" value={customerdata?.type === '2' ? 'Payout' : 'Collection'} />
        <DetailItem label="Charge" value={customerdata?.charge ? `₹${customerdata.charge}` : "N/A"} />
        <DetailItem label="GST" value={customerdata?.gst ? `₹${customerdata.gst}` : "N/A"} />
        <DetailItem label="Additional Charge" value={customerdata?.additionalCharge ? `₹${customerdata.additionalCharge}` : "N/A"} />
        <DetailItem label="Message" value={customerdata?.message || "N/A"} />
        <DetailItem label="Payout Message" value={customerdata?.payoutMessage || "N/A"} />

        {/* Bank Details */}
        <div className="col-12 mt-3">
          <h6 className="fw-semibold text-muted mb-3">BANK DETAILS</h6>
          <div className="row g-3">
            <DetailItem label="Account Number" value={customerdata?.accountNumber} />
            <DetailItem label="IFSC Code" value={customerdata?.ifsc} />
            <DetailItem label="Account Holder" value={customerdata?.holderName} />
            <DetailItem label="Beneficiary ID" value={customerdata?.beneficiaryId} />
          </div>
        </div>

        {/* User Details */}
        <div className="col-12 mt-3">
          <h6 className="fw-semibold text-muted mb-3">USER DETAILS</h6>
          <div className="row g-3">
            <DetailItem label="User ID" value={customerdata?.userId} />
            <DetailItem label="Name" value={customerdata?.userName || "N/A"} />
            <DetailItem label="Phone" value={customerdata?.userPhone || "N/A"} />
            <DetailItem label="Email" value={customerdata?.userEmail || "N/A"} />
            <DetailItem label="Sender ID" value={customerdata?.senderId} />
          </div>
        </div>
      </div>
    </div>
  ) : (
    <div className="text-center py-5">
      <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="feather feather-alert-circle text-muted">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="8" x2="12" y2="12"></line>
        <line x1="12" y1="16" x2="12.01" y2="16"></line>
      </svg>
      <h5 className="mt-3 mb-2">No transaction data</h5>
      <p className="text-muted">Could not find details for this transaction</p>
    </div>
  )}
</Modal.Body>

        <Modal.Footer className="border-0">
          <button
            onClick={handleCloseModal}
            className="btn btn-outline-secondary px-2 rounded-2"
          >
            Close
          </button>
        </Modal.Footer>
      </Modal>


    </div>
  );
};

export default Alltransication;


function DetailItem({ label, value }) {
  return (
    <div className="col-md-6">
      <div className="d-flex flex-column">
        <span className="text-muted small">{label}</span>
        <span className="fw-semibold">{value || "N/A"}</span>
      </div>
    </div>
  );
}


