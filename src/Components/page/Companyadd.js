import React, { useEffect, useState } from "react";
import Header from "../Header";
import { Link, useNavigate } from "react-router-dom";
import Sidebarr from "../Sidebar";
import axios from "axios";
import swal from "sweetalert";
import secureLocalStorage from "react-secure-storage";
import ReactPlayer from "react-player";

const Companyadd = () => {
  const [companyname, setCompanyname] = useState();
  const [companylegalname, setCompanylegalname] = useState();
  const [registrationnumber, setRegistrationnumber] = useState();
  const [textid, setTextid] = useState();
  const [website, setWebsite] = useState();
  const [email, setEmail] = useState();
  const [phonenumber, setPhonenumber] = useState();
  const [country, setCountry] = useState();
  const [address, setAddress] = useState();
  const [discription, setDiscription] = useState();
  const [count, setcount] = useState();
  const [customerlist, setcustomerlist] = useState([]);


  const Navigate = useNavigate();
  let token = secureLocalStorage.getItem("adminidtoken");

  let adddata = () => {
    swal({
      title: "Company added Successfully",
      text: "Company added sucessfully",
      icon: "success",
      buttons: true,
    });
  };

  const addCompany = (e) => {
    e.preventDefault();

    const data = {
      name: companyname,
      legalName: companylegalname,
      registrationNumber: registrationnumber,
      taxtId: textid,
      website: website,
      email: email,
      phone: phonenumber,
      address: address,
      country: country,
      description: discription,
    };
    let options = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios
      .post(`${process.env.REACT_APP_API_KEY}companyInfo/save`, data, options)
      .then((res) => {
        adddata();
        setTimeout(() => {
          Navigate("/tasklist");
        }, 3000);
      })
      .catch((error) => {});
  };

  //   get Team list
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
      .get(`${process.env.REACT_APP_API_KEY}companyInfo/get`, options)
      .then((res) => {
        const responseData = res?.data?.data;

        setcount(responseData?.length || 0);
        setcustomerlist(responseData || []);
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
                Company
              </h2>
            </div>

            <div className="col-md-12">
              <div className="card">
                <div className="card-header">
                  <h5 className="mb-0 text-capitalize">Company Details</h5>
                </div>
                <div className="card-body">
                  <form
                    onSubmit={addCompany}
                    encType="multipart/form-data"
                    className="banner_form">
                    <input
                      type="hidden"
                      name="_token"
                      defaultValue="M5Ms1Z4GEx6hqRPEuULXw4EVAXN9PGreUwLBXESa"
                    />{" "}
                    <div className="row  pb-0">
                      <div className="col-md-6 pb-0">
                        <input type="hidden" id="id" name="id" />
                        <div className="form-group">
                          <label
                            htmlFor="name"
                            className="title-color text-capitalize">
                            Company Name
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Please Enter Task Title here"
                            className="js-example-responsive form-control w-100"
                            value={companyname}
                            onChange={(e) => {
                              setCompanyname(e.target.value);
                            }}></input>
                        </div>
                      </div>
                      <div className="col-md-6 pb-0">
                        <div className="form-group mb-0">
                          <label
                            htmlFor="name"
                            className="title-color text-capitalize">
                            Company Legal Name
                          </label>
                          <input
                            required
                            value={companylegalname}
                            onChange={(e) => {
                              setCompanylegalname(e.target.value);
                            }}
                            className="form-control"
                            placeholder="Enter Task Discription"
                          />
                        </div>
                      </div>

                      <div className="col-md-6 pb-0">
                        <input type="hidden" id="id" name="id" />
                        <div className="form-group">
                          <label
                            htmlFor="name"
                            className="title-color text-capitalize">
                            Company Registration Number
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Please Enter Task Title here"
                            className="js-example-responsive form-control w-100"
                            value={registrationnumber}
                            onChange={(e) => {
                              setRegistrationnumber(e.target.value);
                            }}></input>
                        </div>
                      </div>
                      <div className="col-md-6 pb-0">
                        <div className="form-group mb-0">
                          <label
                            htmlFor="name"
                            className="title-color text-capitalize">
                            Company TextID
                          </label>
                          <input
                            required
                            value={textid}
                            onChange={(e) => {
                              setTextid(e.target.value);
                            }}
                            className="form-control"
                            placeholder="Enter Task Discription"
                          />
                        </div>
                      </div>

                      <div className="col-md-6 pb-0">
                        <input type="hidden" id="id" name="id" />
                        <div className="form-group">
                          <label
                            htmlFor="name"
                            className="title-color text-capitalize">
                            Company Website
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Please Enter Task Title here"
                            className="js-example-responsive form-control w-100"
                            value={website}
                            onChange={(e) => {
                              setWebsite(e.target.value);
                            }}></input>
                        </div>
                      </div>

                      <div className="col-md-6 pb-0">
                        <div className="form-group mb-0">
                          <label
                            htmlFor="name"
                            className="title-color text-capitalize">
                            Company Email
                          </label>
                          <input
                            required
                            type="email"
                            value={email}
                            onChange={(e) => {
                              setEmail(e.target.value);
                            }}
                            className="form-control"
                            placeholder="Enter Email"
                          />
                        </div>
                      </div>

                      <div className="col-md-6 pb-0">
                        <input type="hidden" id="id" name="id" />
                        <div className="form-group">
                          <label
                            htmlFor="name"
                            className="title-color text-capitalize">
                            Company Phone Number
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Please Enter Phone Number"
                            className="js-example-responsive form-control w-100"
                            value={phonenumber}
                            onChange={(e) => {
                              setPhonenumber(e.target.value);
                            }}></input>
                        </div>
                      </div>

                      <div className="col-md-6 pb-0">
                        <div className="form-group mb-0">
                          <label
                            htmlFor="name"
                            className="title-color text-capitalize">
                            Company Address
                          </label>
                          <input
                            required
                            type="text"
                            value={address}
                            onChange={(e) => {
                              setAddress(e.target.value);
                            }}
                            className="form-control"
                            placeholder="Enter Email"
                          />
                        </div>
                      </div>

                      <div className="col-md-6 pb-0">
                        <input type="hidden" id="id" name="id" />
                        <div className="form-group">
                          <label
                            htmlFor="name"
                            className="title-color text-capitalize">
                            Company Country
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Please Enter Country"
                            className="js-example-responsive form-control w-100"
                            value={country}
                            onChange={(e) => {
                              setCountry(e.target.value);
                            }}></input>
                        </div>
                      </div>

                      <div className="col-md-6 pb-0">
                        <div className="form-group mb-0">
                          <label
                            htmlFor="name"
                            className="title-color text-capitalize">
                            Company Discription
                          </label>
                          <input
                            required
                            type="text"
                            value={discription}
                            onChange={(e) => {
                              setDiscription(e.target.value);
                            }}
                            className="form-control"
                            placeholder="Enter Discription"
                          />
                        </div>
                      </div>

                      {/* <div className="col-md-6 pb-0 d-flex flex-column justify-content-center mb-0">
                        <div className="form-group">
                          <label
                            htmlFor="name"
                            className="title-color text-capitalize">
                            Priority
                          </label>
                          <select
                            className="form-control"
                            value={priority}
                            onChange={(e) => setPriority(e.target.value)}>
                            <option value="" disabled>
                              Select priority
                            </option>
                            <option value="LOW">LOW</option>
                            <option value="HIGH">HIGH</option>
                            <option value="MEDIUM">MEDIUM</option>
                            <option value="CRITICAL">CRITICAL</option>
                          </select>
                        </div>
                      </div> */}

                      {/* Task Assign Type */}

                      {/* Task Id - show team or employee list based on selection */}

                      <div className="col-12 d-flex justify-content-end flex-wrap gap-10">
                        <button type="submit" className="btn btn--primary px-4">
                          Save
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

export default Companyadd;
