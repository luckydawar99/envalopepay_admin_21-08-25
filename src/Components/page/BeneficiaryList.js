import React, { useEffect, useState } from "react";
import "../sidebar.css";
import Header from "../Header";
import { Link, useNavigate } from "react-router-dom";
import Sidebarr from "../Sidebar";
import secureLocalStorage from "react-secure-storage";
import axios from "axios";
import swal from "sweetalert";
import Pagination from "react-js-pagination";
import toast, { Toaster } from "react-hot-toast";
import ClipLoader from "react-spinners/ClipLoader";
import * as XLSX from "xlsx";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

const BeneficiaryList = () => {
  const [beneficiaryList, setBeneficiaryList] = useState([]);
  const [filteredBeneficiaryList, setFilteredBeneficiaryList] = useState([]);
  const [count, setCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [downloadType, setDownloadType] = useState("csv");
  const [activePage, setActivePage] = useState(1);
  const itemsPerPage = 10;

  let token = secureLocalStorage.getItem("adminidtoken");
  let navigate = useNavigate();

  // Export to CSV
  const exportToCSV = () => {
    try {
      const beneficiaries = filteredBeneficiaryList || [];
      if (beneficiaries.length === 0) {
        alert("No beneficiary data available to export");
        return;
      }

      const headers = [
        "name",
        "account_no",
        "ifsc",
        "beneficiary_id",
        "status",
        "created_at",
        "user_id",
        "reference"
      ];

      const csvRows = [
        headers.join(","),
        ...beneficiaries.map((row) =>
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
      link.download = `beneficiaries${new Date().toISOString().slice(0, 10)}.csv`;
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
      const beneficiaries = filteredBeneficiaryList || [];
      if (beneficiaries.length === 0) {
        alert("No beneficiary data available to export");
        return;
      }
      const selectedFields = beneficiaries.map((beneficiary) => ({
        beneficiaryName: beneficiary.name,
        accountNumber: beneficiary.account_no,
        ifscCode: beneficiary.ifsc,
        beneficiaryId: beneficiary.beneficiary_id,
        status: beneficiary.status,
        createdAt: beneficiary.created_at,
        userId: beneficiary.user_id,
        reference: beneficiary.reference
      }));

      const worksheet = XLSX.utils.json_to_sheet(selectedFields);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Beneficiaries");

      XLSX.writeFile(
        workbook,
        `beneficiaries${new Date().toISOString().slice(0, 10)}.xlsx`
      );
    } catch (error) {
      console.error("Excel Export Error:", error);
      alert("Excel export failed");
    }
  };

  // Export to PDF
  const exportToPDF = () => {
    try {
      const beneficiaries = filteredBeneficiaryList || [];
      if (beneficiaries.length === 0) {
        alert("No beneficiary data available to export");
        return;
      }

      const doc = new jsPDF({
        orientation: "landscape",
        unit: "mm",
      });
      doc.setFontSize(16);
      doc.text("Beneficiary Data Export", 14, 15);

      const headers = ["Name", "Account No", "IFSC", "Beneficiary ID", "Status", "Created At"];

      const bodyData = beneficiaries.map((row) => [
        row.name || "",
        row.account_no || "",
        row.ifsc || "",
        row.beneficiary_id || "",
        row.status || "",
        row.created_at ? new Date(row.created_at).toLocaleDateString() : ""
      ]);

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
        didDrawPage: function (data) {
          const pageCount = doc.internal.getNumberOfPages();
          doc.setFontSize(10);
          doc.text(
            `Page ${data.pageNumber} of ${pageCount}`,
            data.settings.margin.left,
            doc.internal.pageSize.height - 10
          );
        },
      });

      doc.save(`beneficiaries${new Date().toISOString().slice(0, 10)}.pdf`);
    } catch (error) {
      console.error("PDF Export Error:", error);
      alert("PDF export failed: " + error.message);
    }
  };

  const handleDownload = () => {
    if (!filteredBeneficiaryList?.length) {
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

  useEffect(() => {
    getBeneficiaryList();
  }, []);

  let getBeneficiaryList = () => {
    setIsLoading(true);
    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    };

    axios
      .get(`${process.env.REACT_APP_API_KEY}user_beneficiary_list/getAll`, options)
      .then((res) => {
        const responseData = res?.data?.data;
        setCount(responseData?.length || 0);
        setBeneficiaryList(responseData || []);
        setFilteredBeneficiaryList(responseData || []);
      })
      .catch((error) => {
        console.log(error);
        toast.error("Failed to fetch beneficiary data");
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const handleFilter = (event) => {
    const searchTerm = event.target.value.toLowerCase();
    const result = beneficiaryList.filter(
      (item) =>
        item?.name?.toLowerCase().includes(searchTerm) ||
        item?.account_no?.toLowerCase().includes(searchTerm) ||
        item?.ifsc?.toLowerCase().includes(searchTerm) ||
        item?.beneficiary_id?.toLowerCase().includes(searchTerm) ||
        item?.status?.toLowerCase().includes(searchTerm)
    );
    setFilteredBeneficiaryList(result);
    setActivePage(1);
  };

  const handlePageChange = (pageNumber) => {
    setActivePage(pageNumber);
  };

  const renderBeneficiaryData = (beneficiary, index) => {
    const adjustedIndex = (activePage - 1) * itemsPerPage + index + 1;

    return (
      <tr key={index}>
        <td>{adjustedIndex}</td>
        <td>{beneficiary?.name}</td>
        <td>{beneficiary?.account_no}</td>
        <td>{beneficiary?.ifsc}</td>
        <td>{beneficiary?.beneficiary_id}</td>
        {/* <td>
          <div className="text-center">
            {beneficiary?.status === "ACTIVE" || beneficiary?.status === "Active" ? (
              <div className="btn btn-primary">Active</div>
            ) : beneficiary?.status === "FAILED" ? (
              <div className="btn btn-danger">Failed</div>
            ) : (
              <div className="btn btn-warning">Pending</div>
            )}
          </div>
        </td> */}
        <td>{beneficiary?.created_at ? new Date(beneficiary.created_at).toLocaleDateString() : 'N/A'}</td>
        {/* <td>
          <div className="d-flex justify-content-center gap-2">
            <Link
              to="#"
              title="View Details"
              className="btn btn-outline-info btn-sm square-btn">
              <i className="fa fa-eye" aria-hidden="true"></i>
            </Link>
          </div>
        </td> */}
      </tr>
    );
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
          <div className="row align-items-center mt-4 mb-3">
            <div className="col-md-4 col-lg-6 mb-2 mb-md-0">
              <h2 className="h1 mb-0 text-capitalize d-flex align-items-center gap-2">
                <img
                  width="20"
                  src="https://6valley.6amtech.com/public/assets/back-end/img/customer.png"
                  alt=""
                />
                Beneficiary List
                <span className="badge badge-soft-dark radius-50">{count}</span>
              </h2>
            </div>
          </div>

          <div className="card mb-5">
            <div className="px-3 py-4">
              <div className="row gy-2 align-items-center justify-content-between">
                <div className="col-sm-12 col-md-6 col-lg-4">
                  <div className="row gx-2 align-items-center">
                    <form onSubmit={(e) => e.preventDefault()}>
                      <div className="input-group input-group-merge input-group-custom">
                        <div className="input-group-prepend">
                          <div className="input-group-text">
                            <i className="fa fa-search" aria-hidden="true"></i>
                          </div>
                        </div>
                        <input
                          onChange={handleFilter}
                          type="search"
                          name="searchValue"
                          className="form-control"
                          placeholder="Search beneficiaries..."
                          aria-label="Search beneficiaries"
                        />
                        <button type="submit" className="btn btn--primary">
                          Search
                        </button>
                      </div>
                    </form>
                  </div>
                </div>

                {/* <div className="col-sm-12 col-md-6 col-lg-8">
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      justifyContent: "flex-end",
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
                </div> */}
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
                {filteredBeneficiaryList.length > 0 ? (
                  <table
                    style={{ textAlign: "left" }}
                    className="table table-hover table-borderless table-thead-bordered table-nowrap table-align-middle card-table w-100">
                    <thead className="thead-light thead-50 text-capitalize">
                      <tr>
                        <th>SL</th>
                        <th>Beneficiary Name</th>
                        <th>Account Number</th>
                        <th>IFSC Code</th>
                        <th>Beneficiary ID</th>
                        {/* <th className="text-center">Status</th> */}
                        <th>Created Date</th>
                        {/* <th className="text-center">Actions</th> */}
                      </tr>
                    </thead>
                    <tbody>
                      {filteredBeneficiaryList
                        .slice(
                          (activePage - 1) * itemsPerPage,
                          activePage * itemsPerPage
                        )
                        .map((beneficiary, index) =>
                          renderBeneficiaryData(beneficiary, index)
                        )}
                    </tbody>
                  </table>
                ) : (
                  <div className="text-center p-4">
                    <img
                      className="mb-3 w-160"
                      src="https://6valley.6amtech.com/public/assets/back-end/img/empty-state-icon/default.png"
                      alt="Image Description"
                    />
                    <p className="mb-0 order-stats__subtitle">No Data found</p>
                  </div>
                )}
                <div className="d-flex justify-content-center mt-4">
                  {filteredBeneficiaryList.length > itemsPerPage && (
                    <Pagination
                      activePage={activePage}
                      itemsCountPerPage={itemsPerPage}
                      totalItemsCount={filteredBeneficiaryList.length}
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
              <div className="px-4 d-flex justify-content-lg-end"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BeneficiaryList;