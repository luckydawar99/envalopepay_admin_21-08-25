import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import swal from "sweetalert";
import axios from "axios";
import secureLocalStorage from "react-secure-storage";
import toast, { Toaster } from "react-hot-toast";
import Pagination from "react-js-pagination";
import ReactPlayer from "react-player";
import ClipLoader from "react-spinners/ClipLoader";

const Singlebanner = () => {
  let navigate = useNavigate();
  const [bannerlist, setBannerlist] = useState([]);
  const [activePage, setActivePage] = useState(1);
  const itemsPerPage = 10;
  const [isLoading, setIsLoading] = useState(false);

  let banneredit = () => {
    navigate(`/editsinglebanner`);
  };

  let token = secureLocalStorage.getItem("adminidtoken");

  let deletebanner = (item) => {
    swal({
      title: "Are you sure?",
      text: "Once deleted, you will not be able to recover this banner file!",
      icon: "warning",
      buttons: true,
      dangerMode: true,
    }).then((willDelete) => {
      if (willDelete) {
        let deletebannerimage = () => {
          let options = {
            headers: {
              Authorization: token,
            },
          };
          axios
            .delete(
              `${process.env.REACT_APP_API_KEY}admin/banners/delete/${item}`,
              options
            )
            .then((res) => {
              getBannerlist();
            })
            .catch((error) => { });
        };
        deletebannerimage();
        swal("Poof! Your banner file has been deleted!", {
          icon: "success",
        });
      } else {
        swal("Your banner is safe!");
      }
    });
  };

  let add_banner = () => {
    navigate(`/addsinglebanner`);
  };

  useEffect(() => {
    getBannerlist();
  }, [0]);

  let getBannerlist = () => {
    setIsLoading(true);
    let options = {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    };
    axios
      .get(`${process.env.REACT_APP_API_KEY}singleBanner/getAll`, options)
      .then((res) => {
        setBannerlist(res.data.data);
      })
      .catch((error) => { })
      .catch((error) => { })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const activedeactive = (item) => {
    const Data = {
      bannerId: item,
    };
    let options = {
      headers: {
        token: token,
      },
    };
    axios
      .post(
        `${process.env.REACT_APP_API_KEY}admin/api/activeDeactive_banner`,
        Data,
        options
      )
      .then((res) => {
        toast.success(res.data.message);
        getBannerlist();
      })
      .catch((error) => { });
  };

  const handlePageChange = (pageNumber) => {
    setActivePage(pageNumber);
  };

  const unblock = (id) => {

    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios
      .get(`${process.env.REACT_APP_API_KEY}singleBanner/status/${id}`, options)
      .then((res) => {
        if (res?.data?.result) {
          swal({
            title: "Single Banner Status Changed",
            icon: "success",
          });
          getBannerlist();
        } else {
          swal({
            title: "Error",
            text: res.data.message || "Something went wrong.",
            icon: "error",
          });
        }
      })
      .catch((error) => {
        const msg = error.response?.data?.message || "Server error occurred.";
        swal({
          title: "Error",
          text: msg,
          icon: "error",
        });
      });
  };
  const renderBannerData = (bannerdata, index) => {
    const adjustedIndex = (activePage - 1) * itemsPerPage + index + 1;
    return (
      <tr id={`data-${index}`}>
        <td className="pl-xl-5">{adjustedIndex}</td>
        <td>
          {bannerdata?.image_url ? (
            typeof bannerdata?.SingleBanner === 'object' ? (
              <img
                src={URL.createObjectURL(bannerdata?.image_url)}
                alt="Banner"
                className="rounded"
                width={44}
              />
            ) : (
              <img
                src={`${process.env.REACT_APP_IMG_URL}${bannerdata?.image_url}`}
                // src={`http://157.66.191.36:8084/uploads/images/${bannerdata.imageUrl}`}
                alt="Banner"
                className="rounded"
                width={44}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = '/images.png';
                }}
              />
            )
          ) : (
            <img
              src="/images.png"
              alt="Default Banner"
              className="rounded"
              width={44}
            />
          )}

        </td>
        <td>{bannerdata?.title}</td>
        <td>{bannerdata?.code}</td>
        <td>{bannerdata?.description}</td>

        <td>
          <div
            onClick={() => unblock(bannerdata?.id)}
            className="text-center"
          >
            {bannerdata?.active === true ? (
              <div
                className={`btn btn-primary`}
              >
                Active
              </div>
            ) : (
              <div className="btn btn-danger">Deactive</div>
            )}
          </div>
        </td>
        <td>
          <div className="d-flex gap-10 justify-content-center">
            <span
              className="btn btn-outline--primary btn-sm cursor-pointer edit"
              onClick={() => {
                banneredit(
                  secureLocalStorage.setItem("banner_id", bannerdata?.id)
                );
              }}
              title="Edit"
            >
              <i className="fa fa-pencil-square-o" aria-hidden="true" />
            </span>
            <a
              onClick={() => {
                deletebanner(bannerdata?.id);
              }}
              className="btn btn-outline-danger btn-sm cursor-pointer delete"
              title="Delete"
              id={index + 1}
            >
              <i className="fa fa-trash-o" aria-hidden="true" />
            </a>
          </div>
        </td>
      </tr>
    );
  };

  return (
    <div>
      <Toaster />
      {/* <Header /> */}
      <div
        className="container row"
        style={{ paddingLeft: "0px", paddingRight: "0px", marginLeft: "0px" }}
      >
        <div className="col-lg-3 col-md-4">{/* <Sidebarr /> */}</div>

        <div className="col-lg-9 col-md-8" style={{ marginTop: "94px" }}>
          <div className="mt-3 mb-5">
            <div className="d-flex justify-content-between align-items-center gap-3 mb-3">
              <h2 className="h1 mb-1 text-capitalize d-flex align-items-center gap-2">
                <img
                  width={20}
                  src="https://6valley.6amtech.com/public/assets/back-end/img/banner.png"
                  alt="Banner icon"
                />
                Single Banner
              </h2>
            </div>

            <div className="row" id="banner-table">
              <div className="col-md-12">
                <div className="card">
                  <div className="px-3 py-4">
                    <div className="row align-items-center">
                      <div className="col-md-4 col-lg-6 mb-2 mb-md-0">
                        <h5 className="mb-0 text-capitalize d-flex gap-2">
                          Banner Data
                          <span className="badge badge-soft-dark radius-50 fz-12">
                            {bannerlist?.length}
                          </span>
                        </h5>
                      </div>
                      <div className="col-md-8 col-lg-5">
                        <div className="row gy-2 gx-2 align-items-center text-left">
                          <div className="col-sm-12 col-md-9"></div>
                          <div className="col-sm-12 col-md-3">
                            <div id="banner-btn">
                              <button
                                onClick={add_banner}
                                id="main-banner-add"
                                className="btn btn--primary text-nowrap text-capitalize"
                              >
                                Add single banner
                              </button>
                            </div>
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
                    <div className="table-responsive">
                      <table
                        id="columnSearchDatatable"
                        style={{ textAlign: "left" }}
                        className="table table-hover table-borderless table-thead-bordered table-nowrap table-align-middle card-table w-100"
                      >
                        <thead className="thead-light thead-50 text-capitalize">
                          <tr>
                            <th className="pl-xl-5">SL</th>
                            <th>Image</th>
                            <th>Title</th>
                            <th>Code</th>
                            <th>Discription</th>
                            {/* <th>Published</th> */}
                            <th>Status</th>
                            <th className="text-center">Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {bannerlist
                            .slice(
                              (activePage - 1) * itemsPerPage,
                              activePage * itemsPerPage
                            )
                            .map((bannerdata, index) => {
                              return renderBannerData(bannerdata, index);
                            })}
                        </tbody>
                      </table>
                    </div>
                  )}
                  <div className="table-responsive mt-4">
                    <div className="px-4 d-flex justify-content-lg-center">
                      <div className="d-flex justify-content-center mt-4">
                        <Pagination
                          activePage={activePage}
                          itemsCountPerPage={itemsPerPage}
                          totalItemsCount={bannerlist ? bannerlist.length : 0}
                          pageRangeDisplayed={5}
                          onChange={handlePageChange}
                          itemClass="page-item"
                          linkClass="page-link"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Singlebanner;
