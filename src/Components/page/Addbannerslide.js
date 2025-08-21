import React, { useEffect, useState } from "react";
import Header from "../Header";
import { Link, useNavigate } from "react-router-dom";
import Sidebarr from "../Sidebar";
import swal from "sweetalert";
import secureLocalStorage from "react-secure-storage";
import ReactPlayer from "react-player";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import Pagination from "react-js-pagination";
import { MdSignalCellularNull } from "react-icons/md";
const Addbannerslide = () => {
  const [bannerimage, setbannerimage] = useState();
  const [banner, setbanner] = useState();
  let navigate = useNavigate();
  const [title, settitle] = useState();
  const [discription, setdiscription] = useState();
  const [code, setcode] = useState();
  const [banner_url, setbanner_url] = useState();

  // banner list
  const [bannerlist, setBannerlist] = useState([]);
  const [activePage, setActivePage] = useState(1);
  const itemsPerPage = 10;

  let banneredit = () => {
    navigate(`/editbannerlist`);
  };
  const Navigate = useNavigate();
  let token = secureLocalStorage.getItem("adminidtoken");
  // console.log(token, "token");
  let bannercode = secureLocalStorage.getItem("banner_code");
  useEffect(() => {
    getbannerby();
  }, [0]);
  let getbannerby = () => {
    const bannerdata = {
      code: bannercode,
    };
    let options = {
      headers: {
        token: token,
      },
    };
    axios
      .post(
        `${process.env.REACT_APP_API_KEY}admin/api/getBanner_byId`,
        bannerdata,
        options
      )
      .then((res) => {
        setbanner(res.data.data);
      })
      .catch((error) => { });
  };

  let editdata = () => {
    swal({
      title: "Banner slide inserted Successfully",
      text: "Banner slide inserted sucessfully",
      icon: "success",
      buttons: true,
    });
  };

  const bannerSlideInsert = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("image", bannerimage);
    formData.append("title", title);
    formData.append("banner_code", bannercode);
    formData.append("description", discription);
    formData.append("link", banner_url ? banner_url : banner?.banner_url);
    let options = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    axios
      .post(
        `${process.env.REACT_APP_API_KEY}bannerSlide/insert`,
        formData,
        options
      )
      .then((res) => {
        getBannerlist()
        setbannerimage(null)
        settitle("")
        setdiscription("")
        // setTimeout(() => {
        //   Navigate("/bannerlist");
        // }, 3000);
        editdata();
      })
      .catch((error) => { });
    
  };

  // bannerlist

  useEffect(() => {
    getBannerlist();
  }, [0]);

  let getBannerlist = () => {
    let options = {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    };
    axios
      .get(
        `${process.env.REACT_APP_API_KEY}bannerSlide/getByCode/${bannercode}`,
        options
      )
      .then((res) => {
        setBannerlist(res?.data?.data);
      })
      .catch((error) => { });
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
  const Deletebannerslide = (id) => {
    swal({
      title: "Are you sure?",
      text: "Once deleted, you will not be able to recover this record!",
      icon: "warning",
      buttons: ["Cancel", "Delete"],
      dangerMode: true,
    }).then((willDelete) => {
      if (willDelete) {
        axios
          .delete(`${process.env.REACT_APP_API_KEY}bannerSlide/delete/${id}`, {
            headers: {
              Authorization: `Bearer ${token}`,
              // "Content-Type": "application/json",
            },
          })
          .then((res) => {
            toast.success(res?.data?.message || "Delete successful!");
           getBannerlist();
          })
          .catch((error) => {
            console.error(error);
            toast.error("Failed to delete record!");
          });
      }
    });
  };
  const handlePageChange = (pageNumber) => {
    setActivePage(pageNumber);
  };

  const renderBannerData = (bannerdata, index) => {
    const adjustedIndex = (activePage - 1) * itemsPerPage + index + 1;
    return (
      <tr id={`data-${index}`}>
        <td className="pl-xl-5">{adjustedIndex}</td>
        <td>
          <Link
            //  to="/employeedetails"
            onClick={() => {
              secureLocalStorage.setItem("customerid", bannerdata?.id);
            }}
            className="title-color hover-c1 d-flex align-items-center gap-10">
            {bannerdata?.image_url ? (
              bannerdata?.image_url.startsWith("http") ? (
                <img
                  className="avatar rounded-circle "
                  width={40}
                  src={bannerdata?.image_url}
                  alt="User Profile"
                />
              ) : (
                <img
                  className="avatar rounded-circle "
                  width={40}
                  src={`${process.env.REACT_APP_IMG_URL}${bannerdata?.image_url}`}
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

            {/* {customer?.name} */}
          </Link>
        </td>

        {/* <td>{bannerdata?.imageUrl}</td> */}
        <td>{bannerdata?.title}</td>
        <td>{bannerdata?.link}</td>
        <td>{bannerdata?.banner_code}</td>
        <td>{bannerdata?.description}</td>
        <td>
          {bannerdata?.created_at
            ? new Date(bannerdata?.created_at).toLocaleDateString()
            : "N/A"}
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
              title="Edit">
              <i className="fa fa-pencil-square-o" aria-hidden="true" />
            </span>
            <a
              onClick={() => {
                Deletebannerslide(bannerdata?.id);
              }}
              className="btn btn-outline-danger btn-sm cursor-pointer delete"
              title="Delete"
              id={index + 1}>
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
        style={{ paddingLeft: "0px", paddingRight: "0px", marginLeft: "0px" }}>
        <div className="col-lg-3 col-md-4">{/* <Sidebarr /> */}</div>
        {/* banner slide insert */}
        <div className="col-lg-9 col-md-8" style={{ marginTop: "94px" }}>
          <div className="mt-3 mb-5">
            <div className="d-flex justify-content-between mb-3">
              <div>
                <h2 className="h1 mb-1 text-capitalize d-flex align-items-center gap-2">
                  <img
                    width={20}
                    src="https://6valley.6amtech.com/public/assets/back-end/img/banner.png"
                    alt
                  />
                  Banner Slide form
                </h2>
              </div>
              <div>
                <Link className="btn btn--primary text-white" to="/BannersList">
                  Back
                </Link>
              </div>
            </div>
            <div className="row" style={{ textAlign: "left" }}>
              <div className="col-md-12">
                <div className="card">
                  <div className="card-body">
                    <form
                      onSubmit={bannerSlideInsert}
                      encType="multipart/form-data"
                      className="banner_form">
                      <input
                        type="hidden"
                        name="_token"
                        defaultValue="M5Ms1Z4GEx6hqRPEuULXw4EVAXN9PGreUwLBXESa"
                      />{" "}
                      <input type="hidden" name="_method" defaultValue="put" />{" "}
                      <div className="row g-3">
                        <div className="col-md-6">
                          <div className="form-group">
                            <input type="hidden" id="id" name="id" />
                          </div>
                          <div className="form-group">
                            <label
                              htmlFor="name"
                              className="title-color text-capitalize">
                              Banner title
                            </label>
                            <input
                              className="form-control"
                              placeholder="Enter Banner Title"
                              value={title}
                              onChange={(e) => {
                                settitle(e.target.value);
                              }}
                            />
                          </div>
                          <div className="form-group mb-3">
                            <label
                              htmlFor="name"
                              className="title-color text-capitalize">
                              Banner Description
                            </label>
                            <input
                              className="form-control"
                              placeholder="Enter Banner Description"
                              value={discription}
                              onChange={(e) => {
                                setdiscription(e.target.value);
                              }}
                            />
                          </div>
                     
                          <div className="form-group">
                            <label
                              htmlFor="resource_id"
                              className="title-color text-capitalize">
                              Banner Url
                            </label>
                            <input
                              className="form-control"
                              placeholder="Enter Banner Url"
                              value={banner_url}
                              onChange={(e) => {
                                setbanner_url(e.target.value);
                              }}
                            />
                          </div>
                        </div>

                        <div className="col-lg-6 mt-4 mt-lg-0 from_part_2">
                          <div className="form-group mb-5">
                            <center>
                              {bannerimage ? (
                                bannerimage?.name?.endsWith(".mp4") ||
                                  bannerimage?.name?.endsWith(".mov") ||
                                  bannerimage?.name?.endsWith(".wmv") ||
                                  bannerimage?.name?.endsWith(".flv") ||
                                  bannerimage?.name?.endsWith(".avi") ||
                                  bannerimage?.name?.endsWith(".avchd") ? (
                                  <ReactPlayer
                                    controls
                                    className="upload-img-view"
                                    url={URL.createObjectURL(bannerimage)}
                                  />
                                ) : (
                                  <img
                                    className="upload-img-view"
                                    src={URL.createObjectURL(bannerimage)}
                                    alt="image"
                                  />
                                )
                              ) : (
                                <img
                                  className="upload-img-view"
                                  id="viewer"
                                  src="https://6valley.6amtech.com/public/assets/back-end/img/900x400/img1.jpg"
                                  alt="image"
                                />
                              )}
                            </center>
                          </div>

                          <div className="from_part_2 ">
                            <label className="title-color">Banner slide image</label>
                            <span className="text-info">
                              <span className="text-danger">*</span>
                            </span>
                            <div className="custom-file text-left">
                              <input
                                onChange={(e) => {
                                  setbannerimage(e.target.files[0]);
                                }}
                                type="file"
                                name="image"
                                className="custom-file-input"
                                accept=".jpg, .png, .jpeg, .gif, .bmp, .tif, .tiff, .mp4, .mov, .wmv, .flv, .avi, .avchd|image/*"
                              />
                              <label
                                className="custom-file-label"
                                htmlFor="customFileEg1">
                                Choose File
                              </label>
                            </div>
                          </div>
                        </div>

                        <div className="col-md-12 d-flex justify-content-end gap-3">
                          {/* <button
                            type="reset"
                            className="btn btn-secondary px-4">
                            Reset
                          </button> */}
                          <button
                            type="submit"
                            className="btn btn--primary px-4">
                            Add Banner Slide
                          </button>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* banner slide list */}
        <div
          className="container row"
          style={{
            paddingLeft: "0px",
            paddingRight: "0px",
            marginLeft: "0px",
          }}>
          <div className="col-lg-3 col-md-4">{/* <Sidebarr /> */}</div>

          <div className="col-lg-9 col-md-8">
            <div className="mt-3 mb-5">
              <div className="d-flex justify-content-between align-items-center gap-3 mb-3">
                <h2 className="h1 mb-1 text-capitalize d-flex align-items-center gap-2">
                  <img
                    width={20}
                    src="https://6valley.6amtech.com/public/assets/back-end/img/banner.png"
                    alt="Banner icon"
                  />
                  Banner Slide List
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
                                {/* <button
                                        onClick={add_banner}
                                        id="main-banner-add"
                                        className="btn btn--primary text-nowrap text-capitalize"
                                      >
                                        Add banner
                                      </button> */}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="table-responsive">
                      <table
                        id="columnSearchDatatable"
                        style={{ textAlign: "left" }}
                        className="table table-hover table-borderless table-thead-bordered table-nowrap table-align-middle card-table w-100">
                        <thead className="thead-light thead-50 text-capitalize">
                          <tr>
                            <th className="pl-xl-5">SL</th>

                            <th>Image</th>
                            <th className="text-center">Title</th>
                            <th className="text-center">Link</th>
                            <th className="text-center">Code</th>
                            <th className="text-center">description</th>
                            <th className="text-center">created  Date</th>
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
    </div>
  );
};

export default Addbannerslide;
