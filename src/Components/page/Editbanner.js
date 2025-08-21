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
const Editbanner = () => {
  const [bannerimage, setbannerimage] = useState(null);
  const [banner, setbanner] = useState({});
  const [title, settitle] = useState("");
  const [discription, setdiscription] = useState("");
  const [code, setcode] = useState("");
  const [banner_url, setbanner_url] = useState("");

  // banner list
  let navigate = useNavigate();

  const [bannerlist, setBannerlist] = useState([]);
  const [activePage, setActivePage] = useState(1);
  const itemsPerPage = 10;
  console.log("bannerimg", bannerimage)

  let banneredit = () => {
    navigate(`/editbannerlist`);
  };
  const Navigate = useNavigate();
  let token = secureLocalStorage.getItem("adminidtoken");
  // console.log(token, "token");
  let bannerid = secureLocalStorage.getItem("banner_id");

  useEffect(() => {
    getbannerby();
  }, []);

  const getbannerby = () => {
    axios
      .get(
        `${process.env.REACT_APP_API_KEY}bannerSlide/get/${bannerid}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
      .then((res) => {
        const data = res?.data?.data;
        setbanner(data);
        settitle(data?.title);
        setdiscription(data?.description);
        setcode(data?.banner_code);
        setbanner_url(data?.link?.trim());
        setbannerimage(data?.image_url);
      })
      .catch((error) => {
        console.error("Error fetching banner:", error);
      });
  };

  let editdata = () => {
    swal({
      title: "Banner updated Successfully",
      text: "Banner updated sucessfully",
      icon: "success",
      buttons: true,
    });
  };

  const editbanner = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("id", bannerid);
    formData.append("sliderImage", bannerimage);
    formData.append("title", title);
    formData.append("bannerCode", code);
    formData.append("description", discription);
    formData.append("link", banner_url ? banner_url : banner?.banner_url);
    let options = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    axios
      .put(
        `${process.env.REACT_APP_API_KEY}bannerSlide/update`,
        formData,
        options
      )
      .then((res) => {
        setTimeout(() => {
          Navigate("/addbannerslide");
        }, 3000);
        editdata();
      })
      .catch((error) => { });
    setbannerimage("");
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
        `${process.env.REACT_APP_API_KEY}bannerSlide/getByCode/home`,
        options
      )
      .then((res) => {
        setBannerlist(res.data.data);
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

  const handlePageChange = (pageNumber) => {
    setActivePage(pageNumber);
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
                  Banner update form
                </h2>
              </div>
              <div>
                <Link className="btn btn--primary text-white" to="/bannerlist">
                  Back
                </Link>
              </div>
            </div>
            <div className="row" style={{ textAlign: "left" }}>
              <div className="col-md-12">
                <div className="card">
                  <div className="card-body">
                    <form
                      onSubmit={editbanner}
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
                              Banner Code
                            </label>
                            <input
                              className="form-control"
                              placeholder="Enter Banner Code"
                              value={code}
                              onChange={(e) => {
                                setcode(e.target.value);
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
                                bannerimage instanceof File ? (
                                  // If file selected from input
                                  /\.(mp4|mov|wmv|flv|avi|avchd)$/i.test(bannerimage.name) ? (
                                    <ReactPlayer
                                      controls
                                      className="upload-img-view"
                                      url={URL.createObjectURL(bannerimage)}
                                    />
                                  ) : (
                                    <img
                                      className="upload-img-view"
                                      src={URL.createObjectURL(bannerimage)}
                                      alt="Banner preview"
                                    />
                                  )
                                ) : (
                                  // If string from API
                                  bannerimage.trim() !== "" ? (
                                    /\.(mp4|mov|wmv|flv|avi|avchd)$/i.test(bannerimage) ? (
                                      <ReactPlayer
                                        controls
                                        height={100}
                                        width={150}
                                        url={`${process.env.REACT_APP_IMG_URL}${bannerimage}`}
                                      />
                                    ) : (
                                      <img
                                        className="upload-img-view"
                                        width={64}
                                        src={`${process.env.REACT_APP_IMG_URL}${bannerimage}`}
                                        alt="Banner image"
                                      />
                                    )
                                  ) : (
                                    <img
                                      className="upload-img-view"
                                      width={64}
                                      src="./images.png"
                                      alt="Default banner"
                                    />
                                  )
                                )
                              ) : (
                                <img
                                  className="upload-img-view"
                                  width={64}
                                  src="./images.png"
                                  alt="Default banner"
                                />
                              )}
                            </center>

                          </div>

                          <div className="from_part_2 ">
                            <label className="title-color">Banner image</label>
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
                            Update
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
     
      </div>
    </div>
  );
};

export default Editbanner;
