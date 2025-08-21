import React, { useEffect, useState } from "react";
import Header from "../Header";
import { Link, useNavigate } from "react-router-dom";
import Sidebarr from "../Sidebar";
import axios from "axios";
import swal from "sweetalert";
import secureLocalStorage from "react-secure-storage";
import ReactPlayer from "react-player";

const Departmentadd = () => {
  const [name, setName] = useState("");
  const [discription, setDiscription] = useState("");

 
  const Navigate = useNavigate();

  let token = secureLocalStorage.getItem("adminidtoken");


  let adddata = () => {
    swal({
      title: "Department added Successfully",
      text: "Department inserted sucessfully",
      icon: "success",
      buttons: true,
    });
  };

  const addDepartment = (e) => {
    e.preventDefault();

    const data = {
        "departmentName":name,
        "departmentDescription":discription
    }
  

    let options = {
        headers: {
            Authorization: `Bearer ${token}`,
            Application: "application/json",
        },
    };
    axios
      .post(
        `${process.env.REACT_APP_API_KEY}employeeDepartment/insert`,
        data,
        options
      )
      .then((res) => {
        adddata();
        setTimeout(() => {
          Navigate("/DepartmentList");
        }, 3000);
      })
      .catch((error) => {});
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
                Department Add
              </h2>
            </div>

            <div className="col-md-12">
              <div className="card">
                <div className="card-header">
                  <h5 className="mb-0 text-capitalize">Department Details</h5>
                </div>
                <div className="card-body">
                  <form
                    onSubmit={addDepartment}
                    encType="multipart/form-data"
                    className="banner_form">
                  
                    <div className="row ">
                      <div className="col-md-6">

                        <div className="form-group">
                          <label
                            htmlFor="name"
                            className="title-color text-capitalize">
                            Department Name
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Please Enter User Name"
                            className="js-example-responsive form-control w-100"
                            value={name}
                            onChange={(e) => {
                              setName(e.target.value);
                            }}
                          ></input>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="form-group">
                          <label
                            htmlFor="name"
                            className="title-color text-capitalize">
                            Department Discription
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Please Enter Department Discription"
                            className="js-example-responsive form-control w-100"
                            value={discription}
                            onChange={(e) => {
                              setDiscription(e.target.value);
                            }}
                          ></input>
                        </div>
                      </div>

                    
                      <div className="col-12 d-flex justify-content-end flex-wrap ">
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

export default Departmentadd;
