import React, { useEffect, useState } from "react";
import "../sidebar.css";
import Header from "../Header";
import { Link } from "react-router-dom";
import Sidebarr from "../Sidebar";
import secureLocalStorage from "react-secure-storage";
import axios from "axios";
import swal from "sweetalert";
import Pagination from "react-js-pagination";
import { DateRangePicker } from "rsuite";
import "rsuite/DateRangePicker/styles/index.css";
import ClipLoader from "react-spinners/ClipLoader";
import toast, { Toaster } from "react-hot-toast";
import * as XLSX from "xlsx";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { FaPlus } from "react-icons/fa"; // Font Awesome आइकन के लिए
import { FaUsers } from "react-icons/fa";
import { FaCheckCircle } from "react-icons/fa";
import { FaClock } from "react-icons/fa";
import { FaTimesCircle } from "react-icons/fa";
// import {  useNavigate } from "react-router-dom";

const Userlist = () => {
  const [customerlist, setcustomerlist] = useState([]);
  const [count, setcount] = useState();
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [downloadType, setDownloadType] = useState("csv");
  const [userdashboard, setUserdashboard] = useState([]);
  const [dateRange, setDateRange] = useState([null, null]);
  const [transactionList, setTransactionList] = useState([]);
  const [kycstatus, setkycstatus] = useState("");
  const [filteredCategoryList, setFilteredCategoryList] = useState([]);
  const [activePage, setActivePage] = useState(1);
  // let navigate = useNavigate();

  let token = secureLocalStorage.getItem("adminidtoken");
  // Export to CSV
  const exportToCSV = () => {
    try {
      const users = filteredCategoryList || [];
      if (users.length === 0) {
        alert("No user data available to export");
        return;
      }

      const headers = [
        "memberId",
        "userName",
        "mobile",
        "email",
        "kycStatus",
        "countryCode",
        "lastLoginTime",
        "walletBalance",
        "transactionCount",
        "rewardPoint",
        "rewardPointRedeemed",
      ];

      const csvRows = [
        headers.join(","),
        ...users.map((row) =>
          headers
            .map((field) => `"${String(row[field] || "").replace(/"/g, '""')}"`)
            .join(",")
        ),
      ];

      const csvContent = csvRows.join("\n");
      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `users_export_${new Date()
        .toISOString()
        .slice(0, 10)}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("CSV Export Error:", error);
      alert("CSV export failed");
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
      const selectedFields = users.map((user) => ({
        memberId: user.memberId,
        userName: user.userName,
        mobile: user.mobile,
        email: user.email,
        kycStatus: user.kycStatus,
        countryCode: user.countryCode,
        lastLoginTime: user.lastLoginTime,
        walletBalance: user.walletBalance,
        transactionCount: user.transactionCount,
        rewardPoint: user.rewardPoint,
        rewardPointRedeemed: user.rewardPointRedeemed,
      }));

      // Create worksheet with only the selected fields
      const worksheet = XLSX.utils.json_to_sheet(selectedFields);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Users");

      // Download Excel file
      XLSX.writeFile(
        workbook,
        `users_export_${new Date().toISOString().slice(0, 10)}.xlsx`
      );
    } catch (error) {
      console.error("Excel Export Error:", error);
      alert("Excel export failed");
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
        unit: "mm",
      });

      // Add title
      doc.setFontSize(16);
      doc.text("Users Data Export", 14, 15);

      // Prepare table data with the exact headers you provided
      const headers = [
        "memberId",
        "userName",
        "mobile",
        "countryCode",
        "email",
        "kycStatus",
        "lastLoginTime",
        "walletBalance",
        "transactionCount",
        "rewardPoint",
        "rewardPointRedeemed",
      ];

      const bodyData = users.map((row) =>
        headers.map((header) =>
          row[header] === null || row[header] === undefined
            ? ""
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
          overflow: "linebreak",
          halign: "left",
        },
        headStyles: {
          fillColor: [41, 128, 185],
          textColor: 255,
          fontStyle: "bold",
        },
        columnStyles: {
          0: { cellWidth: "auto" },
          1: { cellWidth: "auto" },
          // Add more column-specific styles if needed
        },
        didDrawPage: function (data) {
          // Footer
          const pageCount = doc.internal.getNumberOfPages();
          doc.setFontSize(10);
          doc.text(
            `Page ${data.pageNumber} of ${pageCount}`,
            data.settings.margin.left,
            doc.internal.pageSize.height - 10
          );
        },
      });

      // Save PDF
      doc.save(`users_export_${new Date().toISOString().slice(0, 10)}.pdf`);
    } catch (error) {
      console.error("PDF Export Error:", error);
      alert("PDF export failed: " + error.message);
    }
  };

  const handleDownload = () => {
    if (!filteredCategoryList?.length) {
      alert("No data available to export");
      return;
    }

    switch (downloadType) {
      case "csv":
        exportToCSV();
        break;
      case "excel":
        exportToExcel();
        break;
      case "pdf":
        exportToPDF();
        break;
      default:
        exportToCSV();
    }
  };

  let unblockcustomer = () => {
    swal({
      title: "User Status Changed",
      icon: "success",
    });
  };

  let unblock = (item) => {
    const data = {
      userId: item,
    };

    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios
      .put(`${process.env.REACT_APP_API_KEY}user/status`, data, options)
      .then((res) => {
        unblockcustomer();
        getcustomerlist();
      })
      .catch((error) => {});
  };

  useEffect(() => {
    setActivePage(1);
  }, [search, kycstatus, dateRange]);

  // Main fetch logic
  useEffect(() => {
    getcustomerlist();
  }, [kycstatus, activePage, itemsPerPage, search, dateRange]);

  const getcustomerlist = () => {
    setIsLoading(true);

    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    };

    const [start, end] = dateRange;

    const params = new URLSearchParams({
      kycStatus: kycstatus || "",
      // active: "true",
      searchValue: search,
      pageNumber: activePage - 1,
      pageSize: itemsPerPage,
    });

    if (start && end) {
      params.append("startDate", start);
      params.append("endDate", end);
    }

    const url = `${
      process.env.REACT_APP_API_KEY
    }user/getByFilter?${params.toString()}`;

    axios
      .get(url, options)
      .then((res) => {
        const responseData = res?.data?.data;
        setcount(responseData?.totalRecords || 0);
        setcustomerlist(responseData?.users || []);
        setFilteredCategoryList(responseData?.users || []);
        setTransactionList(responseData);
      })
      .catch((error) => {
        console.error("API Error:", error);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const handleStatusFilterChange = (event) => {
    const selectedStatus = event.target.value;
    if (selectedStatus === "ALL") {
      setkycstatus("");
    } else {
      setkycstatus(selectedStatus);
    }
    setActivePage(1);
  };

  // user delete
  const deleteUser = (id) => {
    swal({
      title: "Are you sure?",
      text: "Once deleted, you will not be able to recover this record!",
      icon: "warning",
      buttons: ["Cancel", "Delete"],
      dangerMode: true,
    }).then((willDelete) => {
      if (willDelete) {
        axios
          .delete(`${process.env.REACT_APP_API_KEY}user/delete/${id}`, {
            headers: {
              Authorization: `Bearer ${token}`,
              // "Content-Type": "application/json",
            },
          })
          .then((res) => {
            toast.success(res?.data?.message || "Delete successful!");
            getcustomerlist();
          })
          .catch((error) => {
            console.error(error);
            toast.error("Failed to delete record!");
          });
      }
    });
  };

  const renderCustomerData = (customer, index) => {
    const adjustedIndex = (activePage - 1) * itemsPerPage + index + 1;

    return (
      <tr key={index}>
        <td>{adjustedIndex}</td>
        <td>{customer?.memberId}</td>
        <td className="text-center">
          <Link
            to="/userdetails1"
            onClick={() => {
              secureLocalStorage.setItem("customerid", customer?.id);
            }}
            className="title-color hover-c1 d-flex align-items-center gap-10">
            {customer?.profileImageUrl ? (
              customer?.profileImageUrl.startsWith("http") ? (
                <img
                  className="avatar rounded-circle "
                  width={40}
                  src={customer?.profileImageUrl}
                  alt="User Profile"
                />
              ) : (
                <img
                  className="avatar rounded-circle "
                  width={40}
                  src={
                    `${process.env.REACT_APP_IMG_URL}` +
                    customer?.profileImageUrl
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
            )}
            {customer?.userName}
          </Link>
        </td>
        <td>{customer?.mobile}</td>
        <td>
          <div className="mb-1">
            <strong>
              {customer?.email ? (
                <a
                  className="title-color hover-c1"
                  href={`mailto:${customer.email}`}
                  title={customer.email}>
                  {customer.email.length > 15
                    ? customer.email.slice(0, 15) + "..."
                    : customer.email}
                </a>
              ) : (
                "-"
              )}
            </strong>
          </div>
        </td>
        <td>{customer?.kycStatus} </td>
        <td>
          <div onClick={() => unblock(customer?.id)} className="text-center">
            {customer?.active.toString() === "true" ? (
              <div className="btn btn-primary">Active</div>
            ) : (
              <div className="btn btn-danger">Suspended</div>
            )}
          </div>
        </td>
        <td className="text-center">
          {customer?.createdAt
            ? new Date(customer.createdAt).toLocaleDateString("en-CA") // YYYY-MM-DD format
            : ""}
        </td>
        <td className="text-center">
          {customer?.lastLoginTime
            ? new Date(customer.lastLoginTime).toLocaleString()
            : "-"}
        </td>
        <td className="text-center">{customer?.walletBalance?.toFixed(2)}</td>
        <td className="text-center">{customer?.transactionCount} </td>
        <td className="text-center">{customer?.rewardPoint} </td>
        <td className="text-center">{customer?.rewardPointRedeemed} </td>
        {/* <td>
 <div className="d-flex justify-content-center gap-2">
  <Link
    to={"/Updaterewardpoint"}
    className="btn btn-outline--primary btn-sm cursor-pointer edit"
    onClick={() => {
      secureLocalStorage.setItem("userid", customer?.id);
    }}
    title="Edit">
    <i className="fa fa-edit" aria-hidden="true" />  
  </Link>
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
        </td> */}
        <td>
          <div className="d-flex justify-content-center gap-2">
            <Link
              to="/userdetails1"
              onClick={() => {
                secureLocalStorage.setItem("customerid", customer?.id);
              }}
              title="View"
              className="btn btn-outline-info btn-sm square-btn">
              <i className="fa fa-eye" aria-hidden="true"></i>
            </Link>

            <Link
              to={"/useredit"}
              className="btn btn-outline--primary btn-sm cursor-pointer edit"
              onClick={() => {
                secureLocalStorage.setItem("userid", customer?.id);
              }}
              title="Edit">
              <i className="fa fa-pencil-square-o" aria-hidden="true" />
            </Link>
            <a
              onClick={() => deleteUser(customer?.id)}
              className="btn btn-outline-danger btn-sm cursor-pointer delete"
              title="Delete">
              <i className="fa fa-trash-o" aria-hidden="true" />
            </a>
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


  useEffect(() => {
    Userdashboard();
  }, []);
  const Userdashboard = () => {
    axios
      .get(`${process.env.REACT_APP_API_KEY}user_dashboard`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((result) => {
        setUserdashboard(result?.data);
      })
      .catch((err) => {
        console.error("Error fetching user dashboard data:", err);
      });
  };

  return (
    <div>
      <Toaster />
      <div
        className="container row"
        style={{
          paddingLeft: "0px",
          paddingRight: "0px",
          marginLeft: "0px",
        }}>
        <div className="col-lg-3 col-md-4">{/* <Sidebarr /> */}</div>

        <div className="col-lg-9 col-md-8" style={{ marginTop: "94px" }}>
          <h1 className="h1 mb-2 text-capitalize d-flex align-items-center gap-2 ">
            <img
              width="20"
              src="https://6valley.6amtech.com/public/assets/back-end/img/customer.png"
              alt=""
            />
            User Management Dashboard
            <span className="badge badge-soft-dark radius-50"></span>
          </h1>
          <div className="row g-2 mt-1" id="order_stats">
            <div className="col-sm-6 col-lg-4">
              <div
                className="business-analytics d-flex align-items-center gap-3"
                style={{
                  paddingTop: "22px",
                }}>
                <div
                  className="stat-icon total"
                  style={{
                    width: "60px",
                    height: "60px",
                    borderRadius: "10px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "24px",
                    backgroundColor: "rgba(67, 97, 238, 0.15)",
                    color: "#4361ee",
                  }}>
                  <FaUsers
                    size={40}
                    backgroundColor="rgba(67, 97, 238, 0.15)"
                    color="#4361ee"
                  />
                </div>
                <div>
                  <h2 className="business-analytics__title">{userdashboard?.totalUser}</h2>
                  <h5 className="business-analytics__subtitle">Total User</h5>
                </div>
              </div>
            </div>
            <div className="col-sm-6 col-lg-4">
              <div
                className="business-analytics d-flex align-items-center gap-3"
                style={{
                  paddingTop: "22px",
                }}>
                <div
                  className="stat-icon total"
                  style={{
                    width: "60px",
                    height: "60px",
                    borderRadius: "10px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "24px",
                    backgroundColor: "rgba(76, 201, 240, 0.15)",
                    color: "#4cc9f0",
                  }}>
                  <FaCheckCircle
                    size={40}
                    backgroundColor="rgba(67, 97, 238, 0.15)"
                    color="#4cc9f0"
                  />
                </div>
                <div>
                  <h2 className="business-analytics__title">{userdashboard?.kycCompleted}</h2>
                  <h5 className="business-analytics__subtitle">
                    KYC Completed
                  </h5>
                </div>
              </div>
            </div>
            <div className="col-sm-6 col-lg-4">
              <Link to="/userlist">
                <div
                  className="business-analytics d-flex align-items-center gap-3"
                  style={{
                    paddingTop: "22px",
                  }}>
                  <div
                    className="stat-icon total"
                    style={{
                      width: "60px",
                      height: "60px",
                      borderRadius: "10px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "24px",
                      backgroundColor: "rgba(248, 150, 30, 0.15)",
                      color: "#f8961e",
                    }}>
                    <FaClock
                      size={40}
                      backgroundColor="rgba(248, 150, 30, 0.15)"
                      color="#f8961e
"
                    />
                  </div>
                  <div>
                    <h2 className="business-analytics__title">{userdashboard?.kycNotCompleted}</h2>
                    <h5 className="business-analytics__subtitle">
                      KYC Pending
                    </h5>
                  </div>
                </div>
              </Link>
            </div>
          </div>

          <div className="row align-items-center mt-4 mb-3">
            <div className="col-md-4 col-lg-6 mb-2 mb-md-0">
              <h2 className="h1 mb-0 text-capitalize d-flex align-items-center gap-2">
                <img
                  width="20"
                  src="https://6valley.6amtech.com/public/assets/back-end/img/customer.png"
                  alt=""
                />
                User list
                <span className="badge badge-soft-dark radius-50">{count}</span>
              </h2>
            </div>
          
          </div>

          <div className="card mb-5">
            <div className="px-3 py-4">
              <div className="row gy-2 align-items-center">
                <div className="col-sm-8 col-md-6 col-lg-4">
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
                      onClick={getcustomerlist}>
                      Search
                    </button>
                  </div>
                </div>

                <div className="col-auto">
                  <DateRangePicker
                    onChange={(range) => {
                      if (range && Array.isArray(range)) {
                        const [start, end] = range;

                        const isValidStart =
                          start instanceof Date && !isNaN(start);
                        const isValidEnd = end instanceof Date && !isNaN(end);

                        if (isValidStart && isValidEnd) {
                          const formatDate = (date) =>
                            date.getFullYear() +
                            "-" +
                            String(date.getMonth() + 1).padStart(2, "0") +
                            "-" +
                            String(date.getDate()).padStart(2, "0");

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

                <div className="col-auto mt-n3">
                  <span className="mb-1">Kyc-Status</span>
                  <select
                    name="withdraw_status_filter"
                    onChange={handleStatusFilterChange}
                    value={kycstatus}
                    className="custom-select min-w-120 withdraw-status-filter">
                    <option value="ALL">ALL</option>
                    <option value="FULL_KYC">FULL_KYC</option>
                    <option value="NON_KYC">NON_KYC</option>
                    {/* <option value="MINI_KYC">MINI_KYC</option> */}
                  </select>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginTop: "20px",
                  marginBottom: "10px",
                  padding: "0 10px",
                  width: "100%",
                  boxSizing: "border-box",
                  flexWrap: "wrap",
                  gap: "10px",
                }}>
                <div
                  style={{
                    flex: "1 1 auto",
                    minWidth: "150px",
                    maxWidth: "250px",
                    marginRight: "10px",
                  }}>
                  <select
                    value={downloadType}
                    onChange={(e) => setDownloadType(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "10px 15px",
                      borderRadius: "4px",
                      border: "1px solid #ddd",
                      backgroundColor: "#fff",
                      fontSize: "14px",
                      cursor: "pointer",
                    }}>
                    <option value="csv">CSV</option>
                    <option value="excel">Excel</option>
                    <option value="pdf">PDF</option>
                  </select>
                </div>

                {/* Right-aligned download button */}
                <div
                  style={{
                    flex: "0 0 auto",
                    minWidth: "fit-content",
                  }}>
                  <button
                    onClick={handleDownload}
                    style={{
                      padding: "10px 20px",
                      backgroundColor: "#2980b9",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      fontSize: "14px",
                      fontWeight: "600",
                      transition: "all 0.3s ease",
                      whiteSpace: "nowrap",
                      ":hover": {
                        backgroundColor: "#3498db",
                      },
                    }}>
                    <svg
                      style={{
                        width: "16px",
                        height: "16px",
                        fill: "currentColor",
                      }}
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 512 512">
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
                  color="#36d7b7"
                  size={50}
                />
              </div>
            ) : (
              <div className="table-responsive datatable-custom">
                {filteredCategoryList.length > 0 ? (
                  <table
                    style={{ textAlign: "left" }}
                    className="table table-hover table-borderless table-thead-bordered table-nowrap table-align-middle card-table w-100">
                    <thead className="thead-light thead-50 text-capitalize">
                      <tr>
                        <th>SL</th>
                        <th>User Id</th>
                        <th>Profile / User Name </th>
                        <th>Mobile Number</th>
                        <th>Email</th>
                        <th>Kyc Status</th>
                        <th className="text-center">Account Status</th>
                        <th className="text-center">Registration Date</th>
                        <th className="text-center">Last Login</th>
                        <th className="text-center">Wallet Balance</th>
                        <th className="text-center">Transaction Count</th>
                        <th className="text-center">Reward Points</th>
                        <th className="text-center">Redeem Points</th>
                        {/* <th className="text-center">Update Reward points</th> */}
                        <th className="text-center">View</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredCategoryList.map((customer, index) =>
                        renderCustomerData(customer, index)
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
                    <p class="mb-0 order-stats__subtitle">No Data found</p>
                  </div>
                )}

                <div className="d-flex justify-content-center mt-4">
                  {count > itemsPerPage && (
                    <Pagination
                      activePage={activePage}
                      itemsCountPerPage={itemsPerPage}
                      totalItemsCount={count}
                      pageRangeDisplayed={5}
                      onChange={(page) => setActivePage(page)}
                      itemClass="page-item"
                      linkClass="page-link"
                    />
                  )}
                </div>
              </div>
            )}
            <div className="table-responsive mt-4">
              <div className="px-4 d-flex justify-content-lg-end"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Userlist;
