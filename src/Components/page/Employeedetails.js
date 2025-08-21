import React, { useEffect, useState } from "react";
import "../sidebar.css";
import Header from "../Header";
import swal from "sweetalert";
import { Link } from "react-router-dom";
import Sidebarr from "../Sidebar";
import secureLocalStorage from "react-secure-storage";
import axios from "axios";
import Pagination from "react-js-pagination";
const Employeedetails = () => {
  const [customerdata, setcustomerdata] = useState();
  const [count, setcount] = useState();
  const [customerorderdata, setcustomerorderdata] = useState();
  const [ProductListfilter, setProductListfilter] = useState([]);
  const [activePage, setActivePage] = useState(1);
  const itemsPerPage = 5;
  const [activePage1, setActivePage1] = useState(1);
  const [ProductListfilter1, setProductListfilter1] = useState([]);
  const [count1, setcount1] = useState(0);
  const itemsPerPage1 = 5;


  let deleteproducts = () => {
    swal({
      title: "Are you sure?",
      text: "Are you sure that you want to delete this banner?",
      icon: "success",
      dangerMode: true,
    });
  };

  let customeridd = secureLocalStorage.getItem("customerid");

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
        `${process.env.REACT_APP_API_KEY}employee/get/${customeridd}`,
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

        setcount(responseData?.totalElements || 0);
        setcustomerorderdata(responseData?.content || []);
        setProductListfilter(responseData?.content || []);
        // setFilteredCategoryList(responseData?.content || []);
      })
      .catch((error) => { });
  };

  useEffect(() => {
    setProductListfilter(customerorderdata);
  }, [customerorderdata]);
  const handleFilter = (event) => {
    const searchTerm = event.target.value.toLowerCase();
    const result = customerorderdata?.filter((item) =>
      item.products[0]?.product_name?.toLowerCase().includes(searchTerm)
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
        `${process.env.REACT_APP_API_KEY}employee/getLoginActivity/${customeridd}`,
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
        {/* <td className="text-center">{data?.memberId || "-"}</td>
      <td className="text-center">{data?.deviceInfo || "-"}</td> */}
        <td className="text-center">
          {data?.loginTime
            ? new Date(data.loginTime).toLocaleString()
            : "-"}
        </td>
        {/* <td className="text-center">{data?.success || "-"}</td> */}
        <td className="text-center">
          {data?.success ? (
            <span className="badge badge-success">Success</span>
          ) : (
            <span className="badge badge-danger">Failed</span>
          )}
        </td>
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
        <td className="text-center">
          <div className="d-flex justify-content-center gap-10">
            <Link
              to="/Alltransactiondetails"
              onClick={() => {
                secureLocalStorage.setItem("customerid", data?.id);
              }}

              className="btn btn-outline--primary btn-sm edit square-btn"
              title="View"
            >
              <i class="fa fa-eye" aria-hidden="true"></i>{" "}
            </Link>
          </div>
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
              Employee Details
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
                            Mobile: <strong>{customerdata.mobile}</strong>
                          </span>
                        </div>
                      )}

                      {customerdata?.password && (
                        <div>
                          <span className="title-color hover-c1">
                            Password : <strong>{customerdata.password}</strong>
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
                  <h4 className="d-flex align-items-center ">
                    {/* <img
                      src="https://6valley.6amtech.com/public/assets/back-end/img/seller-information.png"
                      alt=""
                    /> */}
                    Employee Role
                  </h4>
                  <div className="media d-flex align-items-center gap-3">
                    <div className="media-body d-flex flex-column gap-2">

                      {customerdata?.employeeRole?.name && (
                        <div>
                          <span className="title-color hover-c1">
                            Name: <strong>{customerdata.employeeRole?.name.slice(0, 10)}</strong>
                          </span>
                        </div>
                      )}

                      {customerdata?.employeeRole?.description && (
                        <div>
                          <span className="title-color hover-c1">
                            Discription: <strong>{customerdata.employeeRole?.description}</strong>
                          </span>
                        </div>
                      )}



                      {customerdata?.employeeRole?.createdAt && (
                        <div>
                          <span className="title-color hover-c1">
                            Created Date:{" "}
                            <strong>
                              {new Date(customerdata.employeeRole.createdAt).toLocaleDateString()}
                            </strong>
                          </span>
                        </div>
                      )}


                      {customerdata?.employeeRole?.kycStatus && (
                        <div>
                          <span className="title-color hover-c1">
                            Kyc Status: <strong>{customerdata?.employeeRole?.kycStatus}</strong>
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

                  <h4 className="d-flex align-items-center ">
                    {/* <img
                      src="https://6valley.6amtech.com/public/assets/back-end/img/seller-information.png"
                      alt=""
                    /> */}
                    Employee Team Details
                  </h4>
                  <div className="media d-flex align-items-center gap-3">
                    <div className="media-body d-flex flex-column gap-2">

                      {customerdata?.employeeTeamList[0]?.teamName && (
                        <div>
                          <span className="title-color hover-c1">
                            Name: <strong>{customerdata?.employeeTeamList[0]?.teamName.slice(0, 10)}</strong>
                          </span>
                        </div>
                      )}

                      {customerdata?.employeeTeamList[0]?.teamDescription && (
                        <div>
                          <span className="title-color hover-c1">
                            Discription: <strong>{customerdata?.employeeTeamList[0]?.teamDescription.slice(0, 20)}</strong>
                          </span>
                        </div>
                      )}



                      {/* {customerdata?.employeeRole?.createdAt && (
                        <div>
                          <span className="title-color hover-c1">
                            Created Date:{" "}
                            <strong>
                              {new Date(customerdata.employeeRole.createdAt).toLocaleDateString()}
                            </strong>
                          </span>
                        </div>
                      )} */}


                      {customerdata?.employeeRole?.kycStatus && (
                        <div>
                          <span className="title-color hover-c1">
                            Kyc Status: <strong>{customerdata?.employeeRole?.kycStatus}</strong>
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

                      {/* {customerdata?.active !== undefined && (
                        <div>
                          <span className="title-color hover-c1 d-flex align-items-center gap-2">
                            Status:
                            <span className={`badge px-3 py-1 rounded-pill fw-bold ${customerdata.active ? "bg-success text-white" : "bg-danger text-white"}`}>
                              {customerdata.active ? "Active" : "Inactive"}
                            </span>
                          </span>
                        </div>
                      )} */}

                    </div>
                  </div>

                </div>

              </div>
            </div>
          </div>
        </div>
        {/* employee login activity */}
        <div className="col-lg-3 col-md-4">{/* <Sidebarr /> */}</div>

        <div className="col-lg-9 col-md-8">
          <div className="mt-3 mb-5">
            <h2 className="h1 mb-0 text-capitalize d-flex align-items-center gap-2">
              <img
                width={20}
                src="https://6valley.6amtech.com/public/assets/back-end/img/customer.png"
                alt=""
              />
              Employee Login Activity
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
                            {/* <th className="text-center">Member ID</th> */}
                            {/* <th className="text-center">Device Info</th> */}
                            <th className="text-center">Login Time</th>
                            <th className="text-center">Status</th>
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
    </div>
  );
};

export default Employeedetails;
