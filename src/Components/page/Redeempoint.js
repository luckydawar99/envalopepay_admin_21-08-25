import React, { useEffect, useState } from "react";
import "../sidebar.css";
import Header from "../Header";
import { Link, useNavigate } from "react-router-dom";
import Sidebarr from "../Sidebar";
import secureLocalStorage from "react-secure-storage";
import axios from "axios";
import swal from "sweetalert";
import Pagination from "react-js-pagination";
import ClipLoader from "react-spinners/ClipLoader";
import * as XLSX from 'xlsx';
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
const Redeempoint = () => {
    const [customerlist, setcustomerlist] = useState([]);
    const [count, setcount] = useState();
    const [isLoading, setIsLoading] = useState(false);
    const [downloadType, setDownloadType] = useState('csv');

    const [filteredCategoryList, setFilteredCategoryList] = useState([]);
    const [activePage, setActivePage] = useState(1);
    const itemsPerPage = 10;

    let token = secureLocalStorage.getItem("adminidtoken");
    let navigate = useNavigate();

    console.log("filteredCategoryList", filteredCategoryList);


    // Export to CSV
    const exportToCSV = () => {
        try {
            const users = filteredCategoryList || [];
            if (users.length === 0) {
                alert("No user data available to export");
                return;
            }

            const headers = [
                "upiId", "redeem_point",
                "ammount", "status", "created_at",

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
            link.download = `Redeem_export${new Date().toISOString().slice(0, 10)}.csv`;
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
                upiId: user.upiId,
                redeem_point: user.redeem_point,
                ammount: user.ammount,
                status: user.status,
                created_at: user.created_at

            }));

            // Create worksheet with only the selected fields
            const worksheet = XLSX.utils.json_to_sheet(selectedFields);
            const workbook = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(workbook, worksheet, 'Users');

            // Download Excel file
            XLSX.writeFile(workbook, `Redeem_export${new Date().toISOString().slice(0, 10)}.xlsx`);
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

            const headers = ["upiId", "redeem_point",
                "ammount", "status", "created_at",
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

            doc.save(`Redeem_export${new Date().toISOString().slice(0, 10)}.pdf`);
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

    let unblockcustomer = () => {
        swal({
            title: "Redeem Status Changed",
            icon: "success",
        });
    };

  

    useEffect(() => {
        getcustomerlist();
    }, [0]);

    let getcustomerlist = () => {
        setIsLoading(true);
        const options = {
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
            }
        };

        axios
            .get(`${process.env.REACT_APP_API_KEY}user_redeem_point/getAll`, options)
            .then((res) => {
                const responseData = res?.data?.data;

                setcount(responseData?.length || 0);
                setcustomerlist(responseData || []);
                setFilteredCategoryList(responseData || []);
            })
            .catch((error) => {
                console.log(error);
            })
            .finally(() => {
                setIsLoading(false);
            });
    };


    const handleFilter = (event) => {
        const searchTerm = event.target.value.toLowerCase();
        const result = customerlist.filter(
            (item) =>
                item?.upiId?.toLowerCase().includes(searchTerm) ||
                item?.redeem_point?.toLowerCase().includes(searchTerm) ||
                item?.ammount?.toLowerCase().includes(searchTerm) ||
                item?.status?.toLowerCase().includes(searchTerm)
        );
        setFilteredCategoryList(result);
        setActivePage(1);
    };

    const handlePageChange = (pageNumber) => {
        setActivePage(pageNumber);
    };

    let add_Team = () => {
        navigate(`/addteam`);
    };


    const renderCustomerData = (customer, index) => {
        const adjustedIndex = (activePage - 1) * itemsPerPage + index + 1;

        return (
            <tr key={index}>
                <td className="text-center">{adjustedIndex}</td>
                <td className="text-center">
                    <Link
                        to="/employeedetails"
                        onClick={() => {
                            secureLocalStorage.setItem("customerid", customer?.id);
                        }}
                        className="title-color hover-c1 d-flex align-items-center gap-10"
                    >

                        {customer?.upiId || 'N/A'}
                    </Link>
                </td>
                <td className="text-center">{customer?.redeem_point}</td>
               
                         <td className="text-center">{customer?.ammount}</td>

                <td className="text-center">{customer?.transaction_id||"N/A"}</td>

                <td className="text-center">{customer?.created_at ? new Date(customer.created_at).toLocaleDateString() : 'N/A'}</td>

                <td>
                    <div
                       
                        className="text-center"
                      
                    >
                        {customer?.status === "Pending" ? (
                            <div className="btn btn-denger">Pending</div>
                        ) : (
                            <div className="btn btn-success">Completed</div>
                        )}
                    </div>
                </td>



                <td className="text-center">
                    <div className="d-flex justify-content-center gap-2">
                       

                        <Link
                            to={"/editReedeem"}
                            className="btn btn-outline--primary btn-sm cursor-pointer edit"
                            onClick={() => {
                                secureLocalStorage.setItem("customerId", customer?.id);
                                secureLocalStorage.setItem("transection_id",customer?.transaction_id)
                            }}

                            title="Edit">
                            <i className="fa fa-pencil-square-o" aria-hidden="true" />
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
                </td>
            </tr>
        );
    };

    return (
        <div>
            {/* <Header /> */}
            <div
                className="container row"
                style={{
                    paddingLeft: "0px",
                    paddingRight: "0px",
                    marginLeft: "0px",
                }}
            >
                <div className="col-lg-3 col-md-4">{/* <Sidebarr /> */}</div>

                <div className="col-lg-9 col-md-8" style={{ marginTop: "94px" }}>
                    <div className="mt-3 mb-5">
                        <h2 className="h1 mb-0 text-capitalize d-flex align-items-center gap-2">
                            <img width="20" src="https://6valley.6amtech.com/public/assets/back-end/img/customer.png" alt="" />
                            Redeem list
                            <span className="badge badge-soft-dark radius-50">{count}</span>
                        </h2>
                    </div>

                    <div className="card mb-5">
                        <div className="px-3 py-4">
                            <div className="row gy-2 align-items-center justify-content-between">
                                {/* Search form on the left */}
                                <div className="col-sm-12 col-md-6 col-lg-4">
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
                                                placeholder="Search here......"
                                                aria-label="Search orders"
                                            />
                                            <button type="submit" className="btn btn--primary">
                                                Search
                                            </button>
                                        </div>
                                    </form>
                                </div>

                                <div className="col-sm-12 col-md-6 col-lg-8">
                                    <div style={{
                                        display: 'flex',
                                        flexDirection: 'row',
                                        justifyContent: 'flex-end',
                                        alignItems: 'center',
                                        marginTop: '20px',
                                        marginBottom: '10px',
                                        padding: '0 10px',
                                        width: '100%',
                                        boxSizing: 'border-box',
                                        flexWrap: 'wrap',
                                        gap: '10px'
                                    }}>
                                        {/* Left-aligned select dropdown */}
                                        <div style={{
                                            flex: '1 1 auto',
                                            minWidth: '150px',
                                            maxWidth: '250px',
                                            marginRight: '10px'
                                        }}>
                                            <select
                                                value={downloadType}
                                                onChange={(e) => setDownloadType(e.target.value)}
                                                style={{
                                                    width: '100%',
                                                    padding: '10px 15px',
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

                                        {/* Right-aligned download button */}
                                        <div style={{
                                            flex: '0 0 auto',
                                            minWidth: 'fit-content'
                                        }}>
                                            <button
                                                onClick={handleDownload}
                                                style={{
                                                    padding: '10px 20px',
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
                                                    whiteSpace: 'nowrap'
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
                            <div className="table-responsive datatable-custom">
                                {filteredCategoryList.length > 0 ? (
                                    <table
                                        style={{ textAlign: "left" }}
                                        className="table table-hover table-borderless table-thead-bordered table-nowrap table-align-middle card-table w-100"
                                    >
                                        <thead className="thead-light thead-50 text-capitalize">
                                            <tr>
                                                <th className="text-center">SL</th>
                                                <th className="text-center">Upi Id</th>
                                                <th className="text-center">Redeem point</th>
                                                <th className="text-center">Ammount</th>

                                                <th className="text-center">TransectionId</th>

                                                <th className="text-center">Create Date</th>
                                                <th className="text-center">Stauts</th>

                                                <th className="text-center">Edit</th>
                                            </tr>
                                        </thead>
                                        <tbody>


                                            {filteredCategoryList
                                                .slice(
                                                    (activePage - 1) * itemsPerPage,
                                                    activePage * itemsPerPage
                                                )
                                                .map((customer, index) =>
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
                                    {filteredCategoryList.length > itemsPerPage && (
                                        <Pagination
                                            activePage={activePage}
                                            itemsCountPerPage={itemsPerPage}
                                            totalItemsCount={filteredCategoryList.length}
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

export default Redeempoint;
