import React, { useEffect, useState } from "react";
import secureLocalStorage from "react-secure-storage";
import axios from "axios";

const Alltransactiondetails = () => {
  const [customerdata, setcustomerdata] = useState(null);
  const [count, setcount] = useState(0);

  const customeridd = secureLocalStorage.getItem("customerid");
  const token = secureLocalStorage.getItem("adminidtoken");

  useEffect(() => {
    getcustomerdata();
  }, []);

  const getcustomerdata = () => {
    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    };

    axios
      .get(`${process.env.REACT_APP_API_KEY}transactionHistory/get/${customeridd}`, options)
      .then((res) => {
        setcustomerdata(res?.data?.data);
        setcount(res?.data?.data ? 1 : 0);
      })
      .catch((error) => {
        console.error("Error fetching employee data:", error);
      });
  };

  const labelStyle = {
    fontWeight: "bold",
    fontSize: "13px",
  };

  const valueStyle = {
    fontSize: "13px",
  };

  return (
    <div className="container-fluid">
      <div className="row">
        {/* Optional Sidebar */}
        <div className="col-lg-3 d-none d-lg-block">{/* <Sidebarr /> */}</div>

        <div className="col-lg-9 col-md-12 py-5">
          <div className="mb-4">
            <h2 className="h3 d-flex align-items-center gap-2 fw-bold" style={{ fontSize: "16px" }}>
              <img
                width={28}
                src="https://6valley.6amtech.com/public/assets/back-end/img/customer.png"
                alt="Employee"
              />
              Transaction Details
              <span className="badge bg-dark text-white">{count}</span>
            </h2>
          </div>

          <div className="d-flex justify-content-center">
            <div className="card shadow-sm p-4" style={{ maxWidth: "800px", width: "100%" }}>
              <div className="card-body">
                {customerdata ? (
                  <>
                    <h4 className="mb-4 d-flex align-items-center gap-2 fw-bold" style={{ fontSize: "18px" }}>
                      <img

                        src="https://6valley.6amtech.com/public/assets/back-end/img/seller-information.png"
                        alt="Employee"
                        style={{ width: "24px", height: "24px" }}
                      />
                      Transaction Information
                    </h4>

                    <div className="row g-2">
                      <div className="col-md-6">
                        <div style={labelStyle} className="mr-3">
                          {
                            customerdata?.payeeProfileUrl ? (
                              customerdata?.payeeProfileUrl.startsWith('http') ? (
                                <img
                                  className=" rounded-circle "
                                  width={80}
                                  src={customerdata?.payeeProfileUrl}
                                  alt="User Profile"
                                />
                              )
                                : (
                                  <img
                                    className=" rounded-circle "

                                    width={80}

                                    src={
                                      `${process.env.REACT_APP_IMG_URL}` + customerdata?.payeeProfileUrl
                                    }
                                  />
                                )
                            ) : (
                              <img className=" rounded-circle avatar-70"
                            width={80}
                            onerror="this.src='https://6valley.6amtech.com/public/assets/front-end/img/image-place-holder.png'"
                            src="https://6valley.6amtech.com/storage/app/public/profile/2022-10-12-63464cd299fc3.png"
                            alt="Image" />
                            
                            )
                          }
                         
                        </div>
                      </div>
                      <div className="col-md-6 d-flex align-items-center ">
                        <div className="title-color hover-c1" style={labelStyle}>Amount: <span cl style={valueStyle}>{customerdata?.amount || "N/A"}</span></div>
                      </div>

                      <div className="col-md-6">
                        <div className="title-color hover-c1" style={labelStyle}>Name: <span style={valueStyle}>{customerdata?.userName || "N/A"}</span></div>
                      </div>
                      <div className="col-md-6">
                        <div className="title-color hover-c1" style={labelStyle}>Payment Mode: <span style={valueStyle}>{customerdata?.paymentMode || "N/A"}</span></div>
                      </div>

                      <div className="col-md-6">
                        <div className="title-color hover-c1" style={labelStyle}>Transaction Type: <span style={valueStyle}>{customerdata?.transactionType || "N/A"}</span></div>
                      </div>
                      <div className="col-md-6">
                        <div className="title-color hover-c1" style={labelStyle}>Reference TransactionId: <span style={valueStyle}>{customerdata?.referenceTransactionId || "N/A"}</span></div>
                      </div>

                      <div className="col-md-6">
                        <div className="title-color hover-c1" style={labelStyle}>Transaction Time:
                          <span style={valueStyle}>
                            {" "}
                            {customerdata?.transactionDateTime
                              ? new Date(customerdata.transactionDateTime).toLocaleString()
                              : "N/A"}
                          </span>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="title-color hover-c1" style={labelStyle}>Transaction Status: <span style={valueStyle}>{customerdata?.transactionStatus || "N/A"}</span></div>
                      </div>


                      <div className="col-md-6">
                        <div className="title-color hover-c1" style={labelStyle}>Pay Name: <span style={valueStyle}>{customerdata?.payeeName || "N/A"}</span></div>
                      </div>
                      <div className="col-md-6">
                        <div className="title-color hover-c1" style={labelStyle}>Pay Phone: <span style={valueStyle}>{customerdata?.payeePhone || "N/A"}</span></div>
                      </div>
                      <div className="col-md-6">
                        <div className="title-color hover-c1" style={labelStyle}>Pay Email: <span style={valueStyle}>{customerdata?.payeeEmail || "N/A"}</span></div>
                      </div>

                      <div className="col-md-6">
                        <div className="title-color hover-c1" style={labelStyle}>Pay Id: <span style={valueStyle}>{customerdata?.payeePaymentId || "N/A"}</span></div>
                      </div>
                      {/* user */}
                      <div className="col-md-6">
                        <div className="title-color hover-c1" style={labelStyle}>User Name: <span style={valueStyle}>{customerdata?.userName || "N/A"}</span></div>
                      </div>

                      <div className="col-md-6">
                        <div className="title-color hover-c1" style={labelStyle}>User Email: <span style={valueStyle}>{customerdata?.userEmail || "N/A"}</span></div>
                      </div>

                      <div className="col-md-6">
                        <div className="title-color hover-c1" style={labelStyle}>User Phone: <span style={valueStyle}>{customerdata?.userName || "N/A"}</span></div>
                      </div>

                      <div className="col-md-6">
                        <div className="title-color hover-c1" style={labelStyle}>User Payment Id: <span style={valueStyle}>{customerdata?.userPaymentId || "N/A"}</span></div>
                      </div>




                      <div className="col-md-6 d-flex align-items-center gap-2 title-color hover-c1">
                        <span style={labelStyle}>Status:</span>
                        <span
                          className={`badge px-3 py-2 fw-bold`}
                          style={{
                            backgroundColor: customerdata?.active ? "green" : "red",
                            color: "#fff",
                            fontSize: "13px",
                          }}
                        >
                          {customerdata?.active ? "Active" : "Inactive"}
                        </span>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="text-center">
                    <img
                      src="https://6valley.6amtech.com/public/assets/back-end/img/empty-state-icon/default.png"
                      alt="No Data"
                      style={{ width: "150px" }}
                    />
                    <p className="mt-3 mb-0 fs-5">No data found</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Alltransactiondetails;



