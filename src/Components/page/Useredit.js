import React, { useEffect, useState } from "react";
import Header from "../Header";
import { Link, useNavigate } from "react-router-dom";
import Sidebarr from "../Sidebar";
import axios from "axios";
import swal from "sweetalert";
import secureLocalStorage from "react-secure-storage";
import ReactPlayer from "react-player";

const Useredit = () => {
  const [userName, setUsername] = useState("");
  const [rewardpoint, setRewardpoint] = useState("");
  const [email, setEmail] = useState("");
  const [userdetails, setUserdetails] = useState();
  const [bannerimage, setbannerimage] = useState(null);

  const Navigate = useNavigate();
  let token = secureLocalStorage.getItem("adminidtoken");
  let userId = secureLocalStorage.getItem("userid");

  console.log(userId);

  let adddata = () => {
    swal({
      title: "User update Successfully",
      text: "User update inserted sucessfully",
      icon: "success",
      buttons: true,
    });
  };
  // userName,email,dateOfJoin,latitude,longitude,profileImageUrl
  // admin/user/get/55
  const addbanner = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("userId", userId);
    formData.append("profileImageUrl", bannerimage);
    formData.append("userName", userName);
    formData.append("email", email);
    formData.append("rewardPoint", rewardpoint);
    let options = {
      headers: {
        Authorization: token,
      },
    };
    axios
      .put(`${process.env.REACT_APP_API_KEY}update_user`, formData, options)
      .then((res) => {
        adddata();
        setTimeout(() => {
          Navigate("/userlist");
        }, 3000);
      })
      .catch((error) => {});
  };

  useEffect(() => {
    getTeamlist();
  }, [0]);

  let getTeamlist = () => {
    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    };

    axios
      .get(`${process.env.REACT_APP_API_KEY}user/get/${userId}`, options)
      .then((res) => {
        const responseData = res?.data?.data;
        setUserdetails(responseData || []);
        setUsername(responseData?.userName);
        setEmail(responseData?.email);
        setRewardpoint(responseData?.rewardPoint);
        setbannerimage(responseData?.profileImageUrl);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div>
      {/* <Header /> */}
      <div
        className="container row"
        style={{ paddingLeft: "0px", paddingRight: "0px", marginLeft: "0px" }}>
        <div className="col-lg-3 col-md-4">{/* <Sidebarr /> */}</div>

        <div className="col-lg-9 col-md-8" style={{ marginTop: "94px" }}>
          <div className="mt-3 mb-5">
            <div className="d-flex justify-content-between align-items-center gap-3 mb-3">
              <h2 className="h1 mb-1 text-capitalize d-flex align-items-center gap-2 mt-3 pl-3">
                Edit User
              </h2>
            </div>

            <div className="col-md-12">
              <div className="card">
                <div className="card-header">
                  <h5 className="mb-0 text-capitalize">User Details</h5>
                </div>
                <div className="card-body">
                  <form
                    onSubmit={addbanner}
                    encType="multipart/form-data"
                    className="banner_form">
                    <input
                      type="hidden"
                      name="_token"
                      defaultValue="M5Ms1Z4GEx6hqRPEuULXw4EVAXN9PGreUwLBXESa"
                    />{" "}
                    <div className="row ">
                      <div className="col-md-6">
                        <input type="hidden" id="id" name="id" />

                        <div className="form-group">
                          <label
                            htmlFor="name"
                            className="title-color text-capitalize">
                            User Name
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Please Enter User Name"
                            className="js-example-responsive form-control w-100"
                            value={userName}
                            onChange={(e) => {
                              setUsername(e.target.value);
                            }}></input>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="form-group">
                          <label
                            htmlFor="name"
                            className="title-color text-capitalize">
                            User Email
                          </label>
                          <input
                            type="email"
                            required
                            placeholder="Please Enter Email"
                            className="js-example-responsive form-control w-100"
                            value={email}
                            onChange={(e) => {
                              setEmail(e.target.value);
                            }}></input>
                        </div>
                      </div>

                      <div className="col-md-6 ">
                        <div className="form-group">
                          <label
                            htmlFor="name"
                            className="title-color text-capitalize">
                            Reward Points
                          </label>
                          <input
                            type="number"
                            required
                            placeholder="Please Enter Reward Points"
                            className="js-example-responsive form-control w-100"
                          value={rewardpoint}
                          onChange={(e) => {
                            setRewardpoint(e.target.value);
                          }}
                          ></input>
                        </div>
                      </div>
                      <div className="col-md-6 d-flex flex-column justify-content-center">
                        <div className="form-group">
                          <center>
                            {bannerimage ? (
                              bannerimage instanceof File ? (
                                // If file selected from input
                                /\.(mp4|mov|wmv|flv|avi|avchd)$/i.test(
                                  bannerimage.name
                                ) ? (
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
                              ) : // If string from API
                              bannerimage.trim() !== "" ? (
                                /\.(mp4|mov|wmv|flv|avi|avchd)$/i.test(
                                  bannerimage
                                ) ? (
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
                      </div>
                      <div className="col-md-6 d-flex flex-column justify-content-center">
                        <div className="custom-file text-left">
                          <input
                            onChange={(e) => {
                              setbannerimage(e.target.files[0]);
                            }}
                            type="file"
                            name="image"
                            className="custom-file-input"
                            accept=".jpg, .png, .jpeg, .bmp, .tif, .tiff, .mp4, .mov, .wmv, .flv, .avi, .avchd|image/*"
                            required
                          />
                          <label
                            className="custom-file-label"
                            htmlFor="customFileEg1">
                            Choose File
                          </label>
                        </div>
                      </div>

                      <div className="col-12 d-flex justify-content-end flex-wrap ">
                        <button type="submit" className="btn btn--primary px-4">
                          Update
                        </button>
                        <button
                          id="update"
                          className="btn btn--primary d--none text-white">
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
  );
};

export default Useredit;
