import React, { useEffect, useState } from "react";
import Header from "./Header";
import "./sidebar.css";
import { Link } from "react-router-dom";
import secureLocalStorage from "react-secure-storage";
import axios from "axios";
import ChartComponent from "./page/ChartComponent";
import Graphdetails from "./page/Graphdetails";
import Profitlossgraph from "./page/Profitlossgraph";
import Kycgraph from "./page/kycgraph";
import Transactionvolumegraph from "./page/Transactionvolumegraph";
import Usergrouthgraph from "./page/Usergrouthgraph";
// import toast, { Toaster } from "react-hot-toast";
const Home = () => {
  const [todaycount, settodaycount] = useState();
  const [totaltransactioncount, setTotaltransactioncount] = useState();
  const [totalkycuser, setTotalkycuser] = useState();
  const [homeData, sethomeData] = useState();
  const [totalemployee, setTotalemployee] = useState();


  let token = secureLocalStorage.getItem("adminidtoken")

  // today transaction count
  useEffect(() => {
    todayTransactioncount();
  }, []);

  let todayTransactioncount = () => {
    const options = {
      headers: {
        Authorization: `Bearer ${token}`

      },
    };

    axios
      .get(`${process.env.REACT_APP_API_KEY}transactionHistory/getTodayCountValue`, options)
      .then((res) => {
        const responseData = res?.data?.data;
        settodaycount(responseData);

      })
      .catch((error) => {
        console.log(error);
      });
  };
  // total transaction count
  useEffect(() => {
    totalTransactioncount();
  }, []);

  let totalTransactioncount = () => {
    const options = {
      headers: {
        Authorization: `Bearer ${token}`

      },
    };

    axios
      .get(`${process.env.REACT_APP_API_KEY}transactionHistory/getTotalCountValue`, options)
      .then((res) => {
        const responseData = res?.data?.data;

        // setcount(responseData?.length || 0);
        setTotaltransactioncount(responseData);

      })
      .catch((error) => {
        console.log(error);
      });
  };

  // total kyc user 
  useEffect(() => {
    totalKycuser();
  }, []);

  let totalKycuser = () => {
    const options = {
      headers: {
        Authorization: `Bearer ${token}`

      },
    };

    axios
      .get(`${process.env.REACT_APP_API_KEY}user/totalKycUser`, options)
      .then((res) => {
        const responseData = res?.data?.data;

        // setcount(responseData?.length || 0);
        setTotalkycuser(responseData);

      })
      .catch((error) => {
        console.log(error);
      });
  };
  // total employee count
  useEffect(() => {
    totalEmployeecount();
  }, []);

  let totalEmployeecount = () => {
    const options = {
      headers: {
        Authorization: `Bearer ${token}`

      },
    };

    axios
      .get(`${process.env.REACT_APP_API_KEY}employee/totalEmpCount`, options)
      .then((res) => {
        const responseData = res?.data?.data;

        // setcount(responseData?.length || 0);
        setTotalemployee(responseData);

      })
      .catch((error) => {
        console.log(error);
      });
  };
  useEffect(() => {
    getHomedata();
  }, []);

  let getHomedata = () => {
    const options = {
      headers: {
        Authorization: `Bearer ${token}`

      },
    };
    axios
      .get(`${process.env.REACT_APP_API_KEY}index`, options)
      .then((res) => {
        const responseData = res?.data;
        // console.log(responseData)
        // setcount(responseData?.length || 0);
        sethomeData(responseData);

      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div>
      {/* <Toaster /> */}
      <div
        className="container row"
        style={{ paddingLeft: "0px", paddingRight: "0px", marginLeft: "0px" }}
      >
        <div className="col-lg-3 col-md-4">{/* <Sidebarr /> */}</div>

        <div className="col-lg-9 col-md-8" style={{ marginTop: "94px" }}>
          <div className="mt-3 mb-5">
            <div className="page-header pb-0 border-0 mb-3 mt-3 ">
              <div className="flex-between row align-items-center mx-1">
                <div>
                  <h2 className="page-header-title">Dashboard</h2>
                  <div>Hello {secureLocalStorage.getItem("adminemail")}</div>
                </div>
              </div>
            </div>
            <div className="row g-2" id="order_stats">
              <div className="col-sm-6 col-lg-3">
                <div className="business-analytics">
                  <h5 className="business-analytics__subtitle">Today's Profit</h5>
                  <h2 className="business-analytics__title">${homeData?.todayAdminProfit}</h2>
                  <img
                    src="https://6valley.6amtech.com/public/assets/back-end/img/total-sale.png"
                    className="business-analytics__img"
                    alt
                  />
                </div>
              </div>
              <div className="col-sm-6 col-lg-3">
                <div className="business-analytics">
                  <h5 className="business-analytics__subtitle">Active User</h5>
                  <h2 className="business-analytics__title">{homeData?.totalActiveUser}</h2>
                  <img
                    src="https://6valley.6amtech.com/public/assets/back-end/img/total-stores.png"
                    className="business-analytics__img"
                    alt
                  />
                </div>
              </div>
              <div className="col-sm-6 col-lg-3">
                <Link to="/userlist">
                  <div className="business-analytics">
                    <h5 className="business-analytics__subtitle">
                      User Completed Kyc
                    </h5>
                    <h2 className="business-analytics__title">
                      {homeData?.kycCompletedPercentage?.split('.')[0] + '%'}
                    </h2>                    {/* <h5 className="business-analytics__subtitle" >Total User {totalkycuser?.totalUser}</h5> */}
                    <img
                      src="https://6valley.6amtech.com/public/assets/back-end/img/total-product.png"
                      className="business-analytics__img"
                      alt
                    />
                  </div>
                </Link>
              </div>
              <div className="col-sm-6 col-lg-3">
                <Link to="/alltransication">
                  <div className="business-analytics">
                    <h5 className="business-analytics__subtitle">
                      Total Transaction
                    </h5>
                    <h2 className="business-analytics__title">{homeData?.totalTransaction}</h2>
                    <img
                      src="https://6valley.6amtech.com/public/assets/back-end/img/total-customer.png"
                      className="business-analytics__img"
                      alt
                    />
                  </div>
                </Link>
              </div>

              <div className="col-sm-6  col-lg-4">
                <Link to="/overviewsale">
                  <div className="business-analytics">
                    <h5 className="business-analytics__subtitle">
                      Today's transactions
                    </h5>
                    <h2 className="business-analytics__title">{homeData?.totalTodayTransaction}</h2>
                    <img
                      src="./sign.png"
                      className="business-analytics__img"
                      alt
                    />
                  </div>
                </Link>
              </div>



              <div className="col-md-12 col-lg-12 col-sm-12">
                <Profitlossgraph />
                <Transactionvolumegraph />
                {/* <Usergrouthgraph/> */}
                <Kycgraph />
              </div>

            </div>




            <div className="row mt-3 g-2">

            </div>
          </div>
        </div>
      </div>
      <div
        className="modal fade"
        id="balance-modal"
        tabIndex={-1}
        role="dialog"
        aria-hidden="true"
      >
        <div className="modal-dialog" role="document">
          <div className="modal-content" style={{ textAlign: "left" }}>
            <div className="modal-header">
              <h5 className="modal-title" id="exampleModalLabel">
                Withdraw Request
              </h5>
              <button
                type="button"
                className="close"
                data-dismiss="modal"
                aria-label="Close"
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>
            <form >
              <div className="modal-body">
                <input
                  type="hidden"
                  name="_token"
                  defaultValue="ogOCpmdAJJ38pWdY4o8txAvCPH58PO03n5rkZpRx"
                />{" "}
             
                <div className id="method-filed__div"></div>
              
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  data-dismiss="modal"
                >
                  Close
                </button>
                <button type="submit" className="btn btn--primary">
                  Request
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
