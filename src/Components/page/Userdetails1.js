import React, { useEffect, useState } from "react";
import "../sidebar.css";
import Header from "../Header";
import swal from "sweetalert";
import { Link } from "react-router-dom";
import Sidebarr from "../Sidebar";
import secureLocalStorage from "react-secure-storage";
import axios from "axios";
import Pagination from "react-js-pagination";
import { Modal, Button } from "react-bootstrap";
import { FaTimes } from "react-icons/fa";
const Userdetails1 = () => {
  const [customerdata, setcustomerdata] = useState();
  const [count, setcount] = useState();
  const [customerorderdata, setcustomerorderdata] = useState();
  const [customerorderdata1, setcustomerorderdata1] = useState();
  const [ProductListfilter, setProductListfilter] = useState([]);
  const [activePage, setActivePage] = useState(1);
  const [activePage1, setActivePage1] = useState(1);
  const [ProductListfilter1, setProductListfilter1] = useState([]);
  const [count1, setcount1] = useState(0);

  const [Customerdata, setCustomerData] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const itemsPerPage1 = 5;
  const itemsPerPage = 5;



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
        setShowModal(true);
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


  let deleteproducts = () => {
    swal({
      title: "Are you sure?",
      text: "Are you sure that you want to delete this user?",
      icon: "success",
      dangerMode: true,
    });
  };

  let customeridd = secureLocalStorage.getItem("customerid");
  // console.log("customerorderdata:", customerorderdata);
  // console.log("Is array:", Array.isArray(customerorderdata));

  let token = secureLocalStorage.getItem("adminidtoken");
  useEffect(() => {
    getcustomerdata();
  }, [0]);
  let getcustomerdata = () => {
    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      }
    };
    axios
      .get(
        `${process.env.REACT_APP_API_KEY}user/get/${customeridd}`,
        options
      )
      .then((res) => {

        setcustomerdata(res.data.data);
      })
      .catch((error) => {

      });
  };

  useEffect(() => {
    getcustomerorderdata();
  }, [0]);
  let getcustomerorderdata = () => {
    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      }
    };
    axios
      .get(
        `${process.env.REACT_APP_API_KEY}transactionHistory/getAll?userId=${customeridd}&pageNumber=0&pageSize=2147483647`,
        options
      )
      .then((res) => {
        const responseData = res?.data?.data;
        setcount(responseData?.length || 0);
        setcustomerorderdata(responseData?.content || []);
        setProductListfilter(responseData?.content || []);
      })
      .catch((error) => { });
  };

  useEffect(() => {
    setProductListfilter(customerorderdata);
  }, [customerorderdata]);

  useEffect(() => {
    setProductListfilter1(customerorderdata1);
  }, [customerorderdata1]);



  const handleFilter = (event) => {
    const searchTerm = event.target.value.toLowerCase();
    const result = customerorderdata?.filter((item) =>
      item?.payeeEmail?.toLowerCase().includes(searchTerm) ||
      item?.payeeName?.toLowerCase().includes(searchTerm) ||
      item?.payeePaymentId?.toLowerCase().includes(searchTerm) ||
      item?.payeePhone?.toLowerCase().includes(searchTerm) ||
      item?.referenceTransactionId?.toLowerCase().includes(searchTerm) ||
      item?.transactionStatus?.toLowerCase().includes(searchTerm) ||
      item?.userEmail?.toLowerCase().includes(searchTerm) ||
      item?.userName?.toLowerCase().includes(searchTerm) ||
      item?.userPaymentId?.toLowerCase().includes(searchTerm) ||
      item?.userPhone?.toLowerCase().includes(searchTerm)
    );
    setProductListfilter(result);
    setActivePage(1);
  };

  const handlePageChange = (pageNumber) => {
    setActivePage(pageNumber);
  };

  // login acitvity api employee/getLoginActivity/{adminId}
  useEffect(() => {
    getloginActivity();
  }, []);

  const getloginActivity = () => {
    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    };

    axios
      .get(
        `${process.env.REACT_APP_API_KEY}user/getLoginActivity/${customeridd}`,
        options
      )
      .then((res) => {
        const responseData = res?.data?.data;
        setcount1(responseData?.length || 0);
        setProductListfilter1(responseData || []);
      })
      .catch((error) => {
        console.error("Error fetching login activity:", error);
      });
  };

  const handlePageChange1 = (pageNumber) => {
    setActivePage1(pageNumber);
  };
  const renderProductData1 = (data, index) => {
    const adjustedIndex = (activePage1 - 1) * itemsPerPage1 + index + 1;

    return (
      <tr key={data.id}>
        <td>{adjustedIndex}</td>
        <td className="text-center">{data?.memberId || "-"}</td>
        <td className="text-center">{data?.deviceInfo || "-"}</td>
        <td className="text-center">
          {data?.loginTime
            ? new Date(data.loginTime).toLocaleString()
            : "-"}
        </td>
        <td className="text-center">
          {data?.success ? (
            <span className="badge badge-success">Success</span>
          ) : (
            <span className="badge badge-danger">Failed</span>
          )}
        </td>
        {/* <td className="text-center">
        <button
          className="btn btn-outline--primary btn-sm edit square-btn"
          onClick={() =>
            secureLocalStorage.setItem("loginActivityId", data?.id)
          }
          title="View"
        >
          <i className="fa fa-eye" aria-hidden="true"></i>
        </button>
      </td> */}
      </tr>
    );
  };
  const renderProductData = (data, index) => {
    const adjustedIndex = (activePage - 1) * itemsPerPage + index + 1;
    return (
      <tr>
        <td>{adjustedIndex}</td>
        <td className="text-center">
          <Link
            to="/userdetails1"
            onClick={() => {
              secureLocalStorage.setItem("customerid", data?.id);
            }}
            className="title-color hover-c1 d-flex align-items-center gap-10"
          >
            {
              data?.payeeProfileUrl ? (
                data?.payeeProfileUrl.startsWith('http') ? (
                  <img
                    className="avatar rounded-circle "

                    width={40}
                    src={data?.payeeProfileUrl}
                    alt="User Profile"
                  />
                )
                  : (
                    <img
                      className="avatar rounded-circle "

                      width={40}

                      src={
                        `${process.env.REACT_APP_IMG_URL}` + data?.payeeProfileUrl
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
        <td className="text-center">
          <a href="#" className="title-color hover-c1">
            {data?.transactionType}
          </a>
        </td>
        <td className="text-center">
          <a href="#" className="title-color hover-c1">
            {data?.paymentMode}
          </a>
        </td>
        <td className="text-center">
          <a href="#" className="title-color hover-c1">
            {data?.payeeName}
          </a>
        </td>
        <td>
          <a href="#" className="title-color hover-c1">
            {data?.userName}
          </a>
        </td>
        <td className="text-center">
          <a href="#" className="title-color hover-c1">
            {data?.appTransactionId}
          </a>
        </td>
        <td className="text-center">
          <a href="#" className="title-color hover-c1">


            {new Date(data.transactionDateTime).toLocaleString()}
          </a>
        </td>
        <td className="text-center">
          <a href="#" className="title-color hover-c1">
            {data?.transactionStatus}
          </a>
        </td>
        {/* <td> ${data?.products[0]?.total}</td> */}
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
  return (
    <div>
      {/* <Header /> */}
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
                src="https://6valley.6amtech.com/public/assets/back-end/img/customer.png"
                alt=""
              />
              User Transaction History
              <span className="badge badge-soft-dark radius-50">{count}</span>
            </h2>
          </div>
          <div className="row" id="printableArea">
            <div className="col-lg-8 mb-3 mb-lg-0">
              <div className="card">
                <div className="p-3">
                  <div className="row justify-content-end">
                    <div className="col-auto">
                      <form>
                        <div className="input-group input-group-merge input-group-custom">
                          <div className="input-group-prepend">
                            <div className="input-group-text">
                              <i class="fa fa-search" aria-hidden="true"></i>
                            </div>
                          </div>
                          <input
                            onChange={handleFilter}
                            id="datatableSearch_"
                            type="search"
                            name="searchValue"
                            className="form-control"
                            placeholder="Search here"
                            aria-label="Search orders"
                            required
                          />
                          <button type="submit" className="btn btn--primary">
                            Search
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
                <div className="table-responsive datatable-custom">
                  {ProductListfilter?.length > 0 ? (
                    <table className="table table-hover table-borderless table-thead-bordered table-nowrap table-align-middle card-table w-100">
                      <thead className="thead-light thead-50 text-capitalize">
                        <tr>
                          <th>Sl</th>
                          <th className="text-center">Pay Profile</th>
                          <th className="text-center">Transaction Type</th>
                          <th className="text-center">Payment Mode</th>
                          <th className="text-center">Pay Name</th>
                          <th>User Name</th>
                          <th className="text-center">Transaction Id</th>
                          <th className="text-center">Transaction Time</th>
                          <th className="text-center">Transaction Status</th>
                          <th className="text-center">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {ProductListfilter.slice(
                          (activePage - 1) * itemsPerPage,
                          activePage * itemsPerPage
                        ).map((data, index) => renderProductData(data, index))}
                      </tbody>
                    </table>
                  ) : (
                    <div class="text-center p-4">
                      <img
                        class="mb-3 w-160"
                        src="https://6valley.6amtech.com/public/assets/back-end/img/empty-state-icon/default.png"
                        alt="Image Description"
                      />
                      <p class="mb-0 order-stats__subtitle">No data found</p>
                    </div>
                  )}
                  <div className="d-flex justify-content-center mt-4">
                    {ProductListfilter?.length > itemsPerPage && (
                      <Pagination
                        activePage={activePage}
                        itemsCountPerPage={itemsPerPage}
                        totalItemsCount={ProductListfilter?.length}
                        pageRangeDisplayed={5}
                        onChange={handlePageChange}
                        itemClass="page-item"
                        linkClass="page-link"
                      />
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="card">
                <div className="card-body">
                  <h4 className=" d-flex align-items-center gap-2">
                    <img
                      src="https://6valley.6amtech.com/public/assets/back-end/img/seller-information.png"
                      alt=""
                    />
                    Personal Information
                  </h4>


                  <div className="media d-flex align-items-center gap-3">
                    <div className="media-body d-flex flex-column gap-2">

                      {customerdata?.name && (
                        <div>
                          <span className="title-color hover-c1">
                            Name: <strong>{customerdata.name.slice(0, 10)}</strong>
                          </span>
                        </div>
                      )}

                      {customerdata?.mobile && (
                        <div>
                          <span className="title-color hover-c1">
                            Mobile: <strong>{customerdata.mobile||"N/A"}</strong>
                          </span>
                        </div>
                      )}

                      {customerdata?.countryCode && (
                        <div>
                          <span className="title-color hover-c1">
                            Country Code: <strong>{customerdata.countryCode||"N/A"}</strong>
                          </span>
                        </div>
                      )}

                      {customerdata?.aadhar_no && (
                        <div>
                          <span className="title-color hover-c1">
                            Aadhar Number: <strong>{customerdata.aadhar_no}</strong>
                          </span>
                        </div>
                      )}

                      {customerdata?.aadhar_name && (
                        <div>
                          <span className="title-color hover-c1">
                            Aadhar Name: <strong>{customerdata.aadhar_name}</strong>
                          </span>
                        </div>
                      )}

                        {customerdata?.pan_no && (
                        <div>
                          <span className="title-color hover-c1">
                            Pan Number: <strong>{customerdata.pan_no}</strong>
                          </span>
                        </div>
                      )}

                      {customerdata?.pan_name && (
                        <div>
                          <span className="title-color hover-c1">
                            Pan Name: <strong>{customerdata.pan_name}</strong>
                          </span>
                        </div>
                      )}

                      {customerdata?.dateOfJoin && (
                        <div>
                          <span className="title-color hover-c1">
                            Joining Date: <strong>{customerdata.dateOfJoin}</strong>
                          </span>
                        </div>
                      )}

                      {customerdata?.kycStatus && (
                        <div>
                          <span className="title-color hover-c1">
                            Kyc Status: <strong>{customerdata.kycStatus}</strong>
                          </span>
                        </div>
                      )}

                      {customerdata?.email && (
                        <div>
                          <span className="title-color hover-c1">
                            Email: <strong>{customerdata.email}</strong>
                          </span>
                        </div>
                      )}

                      {customerdata?.emailVerified !== undefined && (
                        <div>
                          <span className="title-color hover-c1 d-flex align-items-center gap-2">
                            Email Verified:
                            <span className={`badge px-3 py-1 rounded-pill fw-bold ${customerdata.emailVerified ? "bg-success text-white" : "bg-danger text-white"}`}>
                              {customerdata.emailVerified ? "Verified" : "Not Verified"}
                            </span>
                          </span>
                        </div>
                      )}

                      {customerdata?.ekycAadhaar !== undefined && (
                        <div>
                          <span className="title-color hover-c1 d-flex align-items-center gap-2">
                            Aadhaar Verified:
                            <span className={`badge px-3 py-1 rounded-pill fw-bold ${customerdata.ekycAadhaar ? "bg-success text-white" : "bg-danger text-white"}`}>
                              {customerdata.ekycAadhaar ? "Verified" : "Not Verified"}
                            </span>
                          </span>
                        </div>
                      )}

                      {customerdata?.mobileVerified !== undefined && (
                        <div>
                          <span className="title-color hover-c1 d-flex align-items-center gap-2">
                            Mobile:
                            <span className={`badge px-3 py-1 rounded-pill fw-bold ${customerdata.mobileVerified ? "bg-success text-white" : "bg-danger text-white"}`}>
                              {customerdata.mobileVerified ? "Verified" : "Not Verified"}
                            </span>
                          </span>
                        </div>
                      )}

                      {customerdata?.ekycPan !== undefined && (
                        <div>
                          <span className="title-color hover-c1 d-flex align-items-center gap-2">
                            PAN Verified:
                            <span className={`badge px-3 py-1 rounded-pill fw-bold ${customerdata.ekycPan ? "bg-success text-white" : "bg-danger text-white"}`}>
                              {customerdata.ekycPan ? "Verified" : "Not Verified"}
                            </span>
                          </span>
                        </div>
                      )}

                      {customerdata?.active !== undefined && (
                        <div>
                          <span className="title-color hover-c1 d-flex align-items-center gap-2">
                            Status:
                            <span className={`badge px-3 py-1 rounded-pill fw-bold ${customerdata.active ? "bg-success text-white" : "bg-danger text-white"}`}>
                              {customerdata.active ? "Active" : "Inactive"}
                            </span>
                          </span>
                        </div>
                      )}

                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </div>


        {/* user login history */}
        <div className="col-lg-3 col-md-4">{/* <Sidebarr /> */}</div>

        <div className="col-lg-9 col-md-8">
          <div className="mt-3 mb-5">
            <h2 className="h1 mb-0 text-capitalize d-flex align-items-center gap-2">
              <img
                width={20}
                src="https://6valley.6amtech.com/public/assets/back-end/img/customer.png"
                alt=""
              />
              User Login Activity
              <span className="badge badge-soft-dark radius-50">{count1}</span>
            </h2>
          </div>

          <div className="row" id="printableArea">
            <div className="col-lg-8 mb-3 mb-lg-0">
              <div className="card">
                <div className="table-responsive datatable-custom">
                  {ProductListfilter1?.length > 0 ? (
                    <>
                      <table className="table table-hover table-borderless table-thead-bordered table-nowrap table-align-middle card-table w-100">
                        <thead className="thead-light thead-50 text-capitalize">
                          <tr>
                            <th>Sl</th>
                            <th className="text-center">Member ID</th>
                            <th className="text-center">Device Info</th>
                            <th className="text-center">Login Time</th>
                            <th className="text-center">Transaction Status</th>
                            {/* <th className="text-center">Action</th> */}
                          </tr>
                        </thead>
                        <tbody>
                          {ProductListfilter1.slice(
                            (activePage1 - 1) * itemsPerPage1,
                            activePage1 * itemsPerPage1
                          ).map((data, index) => renderProductData1(data, index))}
                        </tbody>
                      </table>

                      <div className="d-flex justify-content-center mt-4">
                        {ProductListfilter1.length > itemsPerPage1 && (
                          <Pagination
                            activePage={activePage1}
                            itemsCountPerPage={itemsPerPage1}
                            totalItemsCount={ProductListfilter1.length}
                            pageRangeDisplayed={5}
                            onChange={handlePageChange1}
                            itemClass="page-item"
                            linkClass="page-link"
                          />
                        )}
                      </div>
                    </>
                  ) : (
                    <div className="text-center p-4">
                      <img
                        className="mb-3 w-160"
                        src="https://6valley.6amtech.com/public/assets/back-end/img/empty-state-icon/default.png"
                        alt="No data"
                      />
                      <p className="mb-0 order-stats__subtitle">No data found</p>
                    </div>
                  )}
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
          {Customerdata ? (
            <div className="bg-light rounded-3 p-4">
              {/* Profile and Amount Section */}
              <div className="d-flex flex-column flex-md-row align-items-center gap-4 mb-4 pb-3 border-bottom">
                <div className="position-relative">
                  <img
                    src={Customerdata?.profileImageUrl?.startsWith('http')
                      ? Customerdata.profileImageUrl
                      : `${process.env.REACT_APP_IMG_URL}${Customerdata?.profileImageUrl}`}
                    alt="Profile"
                    className="rounded-circle border border-3 border-white shadow-sm"
                    width={80}
                    height={80}
                    onError={(e) => {
                      e.target.src = 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png';
                      e.target.onerror = null;
                    }}
                  />
                  <span className={`position-absolute bottom-0 end-0 p-1 rounded-circle border border-2 border-white ${Customerdata?.status === 'Success' ? 'bg-success' : 'bg-danger'}`}
                    style={{ width: '15px', height: '15px' }}></span>
                </div>

                <div className="text-center text-md-start">
                  <h5 className="mb-1 fw-semibold">{Customerdata?.payee_name || Customerdata?.userName || "N/A"}</h5>
                  <p className="text-muted mb-2">{Customerdata?.userEmail || "N/A"}</p>
                  <div className="d-flex align-items-center justify-content-center justify-content-md-start gap-2">
                    <span className="badge bg-opacity-10 text-primary px-3 py-2 fw-semibold">
                      {Customerdata?.status || "N/A"}
                    </span>
                    <span className="fs-5 fw-bold text-dark">
                      {Customerdata?.amount ? `₹${Customerdata.amount.toLocaleString('en-IN')}` : "N/A"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Transaction Details Grid */}
              <div className="row g-3">
                <DetailItem label="Transaction ID" value={Customerdata?.razorpay_order_id} />
                <DetailItem label="Payment ID" value={Customerdata?.payment_id} />
                <DetailItem label="Date & Time" value={Customerdata?.created_at ? new Date(Customerdata.created_at).toLocaleString('en-IN') : "N/A"} />
                <DetailItem label="Transaction Type" value={Customerdata?.transaction_type || "N/A"} />

                {/* Payee Details */}
                <div className="col-12 mt-3">
                  <h6 className="fw-semibold text-muted mb-3">PAYEE DETAILS</h6>
                  <div className="row g-3">
                    <DetailItem label="Name" value={Customerdata?.payee_name || "N/A"} />
                    <DetailItem label="Phone" value={Customerdata?.userPhone || "N/A"} />
                  </div>
                </div>

                {/* User Details */}
                <div className="col-12 mt-3">
                  <h6 className="fw-semibold text-muted mb-3">USER DETAILS</h6>
                  <div className="row g-3">
                    <DetailItem label="Name" value={Customerdata?.userName || "N/A"} />
                    <DetailItem label="Phone" value={Customerdata?.userPhone || "N/A"} />
                    <DetailItem label="Email" value={Customerdata?.userEmail || "N/A"} />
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

export default Userdetails1;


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