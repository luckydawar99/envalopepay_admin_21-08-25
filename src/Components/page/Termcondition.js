
import React, { useEffect, useState } from "react";
import axios from "axios";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import secureLocalStorage from "react-secure-storage";
import toast, { Toaster } from "react-hot-toast";
const Termcondition = () => {
  const [aboutData, setAboutData] = useState([]);
  const [aboutData1, setAboutData1] = useState([]);
  const [title, setTitle] = useState("");
  const [title1, setTitle1] = useState("");
  const [text, setText] = useState("");
  const [text1, setText1] = useState("");

  const token = secureLocalStorage.getItem("adminidtoken");
console.log(title)
console.log(text)
console.log(text1)

console.log(title1)
  const getAbout = () => {
    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
    }
  };
    axios
      .get(`${process.env.REACT_APP_API_KEY}termsConditions/getType/User`,options)
      .then((res) => {
        if (res.data?.data) {
          const data = res.data.data; 
          console.log("User Data:", data);
          setAboutData(data);
          setTitle(data.title || "");
          setText(data.description || "");
        }
      })
    .catch((error) => {console.log(error)});
  };
  useEffect(() => {
    getAbout();
  
  }, [0]);
  const submitForm = (event) => {
    event.preventDefault();
    const dataAbout = {
      type: "User",
      title: title,
      description: text,
    };
    axios
      .post(
        `${process.env.REACT_APP_API_KEY}termsConditions/save`,
        dataAbout,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          }
        }
      )
      .then((res) => {
        toast.success(res?.data?.message || "Data Updated Successfully");
        getAbout();
        console.log(res);
      })
      .catch((error) => {
        console.error("Error submitting form: ", error);
        toast.error("Something went wrong!");
      });
    setTitle("");
    setText("");
  };

  const submitForm1 = (event) => {
    event.preventDefault();
    const dataAbout = {
      type: "Vendor",
      title: title1 ? title1 : aboutData1[1]?.title,
      description: text1 ? text1 : aboutData1[1]?.description,
    };
    const options = {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
      }
    };

    axios
      .post(
        `${process.env.REACT_APP_API_KEY}termsConditions/save`,
        dataAbout,
        options
      )
      .then((res) => {
        toast.success(res?.data?.message || "Data Updated Successfully");
        getAbout1();
      })
      .catch((error) => { });

    setTitle1("");
    setText1("");
  };

  const getAbout1 = () => {
    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
    }
  };
    axios
      .get(`${process.env.REACT_APP_API_KEY}termsConditions/getType/Vendor`,options)
      .then((res) => {
        if (res.data?.data) {
          const data = res.data.data; 
          console.log("Vendor Data:", data);
          setAboutData1(data);
          setTitle1(data.title || "");
          setText1(data.description || "");
        }
      })
      .catch((error) => { });
  };

  useEffect(() => {
    getAbout1();
  }, [0]);
  return (
    <div>
      <Toaster />
      {/* <Header /> */}
      <div
        className="container row"
        style={{ paddingLeft: "0px", paddingRight: "0px", marginLeft: "0px" }}
      >
        <div className="col-lg-3 col-md-4">
        </div>

        <div className="col-lg-9 col-md-8" style={{ marginTop: "94px" }}>
          <div className="mt-3 mb-5">
            <div className="d-flex justify-content-between align-items-center gap-3 mb-3">
              <h2 className="h1 mb-1 text-capitalize d-flex align-items-center gap-2">
                <img
                  width={20}
                  src="https://6valley.6amtech.com/public/assets/back-end/img/banner.png"
                  alt
                />
                Term & Condition
              </h2>
            </div>

            <div className="row mb-5">
              <div className="col-md-12 mb-3">
                <div className="card">
                  <div className="card-header justify-content-center">
                    <h2 className="mb-0 ">Term & Condition for User</h2>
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
                              <ReactQuill value={text}
                                onChange={setText} />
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

              <div className="col-md-12 ">
                <div className="card">
                  <div className="card-header justify-content-center">
                    <h2 className="mb-0">Term & Condition for Vendor</h2>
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

export default Termcondition;
