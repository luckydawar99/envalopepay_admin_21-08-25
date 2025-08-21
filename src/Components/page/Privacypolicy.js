import React, { useEffect, useState } from "react";
import axios from "axios";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import secureLocalStorage from "react-secure-storage";
import toast, { Toaster } from "react-hot-toast";
const Privacypolicy = () => {
  const [aboutData, setAboutData] = useState([]);
  const [title, setTitle] = useState("");
  const [title1, setTitle1] = useState("");
  const [text, setText] = useState("");
  const [text1, setText1] = useState("");

  const token = secureLocalStorage.getItem("adminidtoken");

  const submitForm = (event) => {
    event.preventDefault();
    const dataAbout = {
      type: "User",
      title: title ? title : aboutData[0]?.title,
      description: text ? text : aboutData[0]?.text,
    };
    axios
      .post(
        `${process.env.REACT_APP_API_KEY}privacyPolicy/save`,
        dataAbout,
        {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        }
      }
      )
      .then((res) => {
        console.log("res",res)
        toast.success(res?.data?.message || "Data Updated Successfully");
        getAbout();
      })
      .catch((error) => {console.log(error)});

    setTitle("");
    setText("");
  };

  const getAbout = () => {
    axios
      .get(`${process.env.REACT_APP_API_KEY}privacyPolicy/get/User`, 
        {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        }
      })
      .then((res) => {
        setAboutData(res.data.data);
        setTitle(res.data.data?.title || "");
        setText(res.data.data?.description || "");
      })
      .catch((error) => {});
  };
  useEffect(() => {
    getAbout();
  }, [0]);

  const submitForm1 = (event) => {
    event.preventDefault();

    const dataAbout = {
      type: "Vendor",
      title: title1 ? title1 : aboutData[1]?.title,
      description: text1 ? text1 : aboutData[1]?.text,
    };

    const options = {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        }
    };

    axios
      .post(
        `${process.env.REACT_APP_API_KEY}privacyPolicy/save`,
        dataAbout,
        options
      )
      .then((res) => {
        toast.success(res?.data?.message || "Data Updated Successfully");
        getAbout1();
      })
      .catch((error) => {});

    setTitle1("");
    setText1("");
  };

  const getAbout1 = () => {
    axios
      .get(`${process.env.REACT_APP_API_KEY}privacyPolicy/get/Vendor`, 
        {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        }
      })
      .then((res) => {
       
        setAboutData(res.data.data);
        setTitle1(res.data.data?.title || "");
        setText1(res.data.data?.description || "");
      })
      .catch((error) => {});
  };

  useEffect(() => {
    getAbout1();
  }, [0]);
  return (
    <div>
      <Toaster/>
      {/* <Header /> */}
      <div
        className="container row"
        style={{ paddingLeft: "0px", paddingRight: "0px", marginLeft: "0px" }}
      >
        <div className="col-lg-3 col-md-4">{/* <Sidebarr /> */}</div>

        <div className="col-lg-9 col-md-8 " style={{ marginTop: "94px" }}>
          <div className="mt-3 mb-5">
            <div className="d-flex justify-content-between align-items-center gap-3 mb-3">
              <h2 className="h1 mb-1 text-capitalize d-flex align-items-center gap-2">
                <img
                  width={20}
                  src="https://6valley.6amtech.com/public/assets/back-end/img/banner.png"
                  alt
                />
                Privacy Policy
              </h2>
            </div>

            <div className="row mb-5">
              <div className="col-md-12 mb-3">
                <div className="card">
                  <div className="card-header justify-content-center">
                    <h2 className="mb-0">Privacy Policy for User</h2>
                  </div>

                  <form className="card" onSubmit={submitForm}>
                    <div className="card-body">
                      <div className="form-group">
                        <div className="row">
                          <div className="col-md-12 col-lg-12 col-xxl-12 col-lx-12">
                            <div className="form-group mb-3">
                              <label
                                htmlFor="name"
                                className="title-color text-capitalize"
                              >
                                Title
                              </label>
                              <textarea
                                type="text"
                                className="form-control"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                              />
                            </div>
                          </div>

                          <div className="col-md-12 col-lg-12 col-xxl-12 col-lx-12">
                            <div className="form-group mb-3">
                              <label
                                htmlFor="name"
                                className="title-color text-capitalize"
                              >
                                Description
                              </label>
                              <ReactQuill value={text} onChange={setText} />
                            </div>
                          </div>

                          <div className="col-md-4">
                            <div className="form-group mb-3">
                              <button
                                type="submit"
                                className="btn btn--primary "
                              >
                                Update
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </form>
                </div>
              </div>

              <div className="col-md-12">
                <div className="card">
                  <div className="card-header justify-content-center">
                    <h2 className="mb-0">Privacy Policy for Vendor</h2>
                  </div>

                  <form className="card" onSubmit={submitForm1}>
                    <div className="card-body">
                      <div className="form-group">
                        <div className="row">
                          <div className="col-md-12 col-lg-12 col-xxl-12 col-lx-12">
                            <div className="form-group mb-3">
                              <label
                                htmlFor="name"
                                className="title-color text-capitalize"
                              >
                                Title
                              </label>
                              <textarea
                                type="text"
                                className="form-control"
                                value={title1}
                                onChange={(e) => setTitle1(e.target.value)}
                              />
                            </div>
                          </div>

                          <div className="col-md-12 col-lg-12 col-xxl-12 col-lx-12">
                            <div className="form-group mb-3">
                              <label
                                htmlFor="name"
                                className="title-color text-capitalize"
                              >
                                Description
                              </label>
                              <ReactQuill value={text1} onChange={setText1} />
                            </div>
                          </div>

                          <div className="col-md-4">
                            <div className="form-group mb-3">
                              <button
                                type="submit"
                                className="btn btn--primary"
                              >
                                Update
                              </button>
                            </div>
                          </div>
                        </div>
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

export default Privacypolicy;
