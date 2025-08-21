import React, { useEffect, useState } from "react";
import "../sidebar.css";
import Header from "../Header";
import swal from "sweetalert";
import { Link } from "react-router-dom";
import Sidebarr from "../Sidebar";
import secureLocalStorage from "react-secure-storage";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import Pagination from "react-js-pagination";
const Addnewproducttype = () => {
  const [categorylist, setcategorylist] = useState();
  const [categoryidd, setcategoryidd] = useState();
  const [sizename, setsizename] = useState();
  const [sizeelist, setsizeelist] = useState();
  const [filteredsizeList, setfilteredsizeList] = useState([]);
  const [count, setcount] = useState();
  const [activePage, setActivePage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    setfilteredsizeList(sizeelist);
  }, [sizeelist]);

  let token = secureLocalStorage.getItem("adminidtoken");
  let deleteproducts = () => {
    swal({
      title: "Are you sure?",
      text: "Are you sure that you want to delete this banner?",
      icon: "success",
      dangerMode: true,
    });
  };
  const addsize = (e) => {
    e.preventDefault();

    const formData = {
      productType: sizename,
    };
    let options = {
      headers: {
        token: token,
      },
    };
    axios
      .post(
        `${process.env.REACT_APP_API_KEY}admin/api/createProductType`,
        formData,
        options
      )
      .then((res) => {
        toast.success(res.data.message);

        getsizeelist();
      })
      .catch((error) => {});

    setcategoryidd("");
    setsizename("");
  };

  useEffect(() => {
    getsizeelist();
  }, [0]);
  let getsizeelist = () => {
    axios
      .get(`${process.env.REACT_APP_API_KEY}admin/api/productTypeList`)
      .then((res) => {
        setcount(res?.data?.data?.length);
        setsizeelist(res.data.data);
      })
      .catch((error) => {});
  };

  const handleFilter = (event) => {
    const searchTerm = event.target.value.toLowerCase();
    const result = sizeelist.filter((item) =>
      item?.productType?.toLowerCase().includes(searchTerm)
    );
    setfilteredsizeList(result);
    setActivePage(1);
  };

  const handlePageChange = (pageNumber) => {
    setActivePage(pageNumber);
  };
  const renderProductData = (data, index) => {
    const adjustedIndex = (activePage - 1) * itemsPerPage + index + 1;
    return (
      <tr>
        <td>{adjustedIndex}</td>
        {/* <td>
<div className="avatar-60 d-flex align-items-center rounded">
<img className="img-fluid" alt="" src="https://6valley.6amtech.com/storage/app/public/brand/2023-06-13-6488153b45156.png" />
</div>
</td> */}
        <td>{data?.productType}</td>
  
        <td>
          <div className="d-flex justify-content-center gap-2">
    
            <a
              onClick={deleteproducts}
              className="btn btn-outline-danger btn-sm brand-delete-button square-btn"
              title="Delete"
              id={1}
            >
              <i class="fa fa-trash" aria-hidden="true"></i>
            </a>
          </div>
        </td>
      </tr>
    );
  };
  return (
    <div>
      {/* <Header /> */}
      <Toaster />
      <div
        className="container row"
        style={{ paddingLeft: "0px", paddingRight: "0px", marginLeft: "0px" }}
      >
        <div className="col-lg-3 col-md-4">
          {/* <Sidebarr /> */}
        </div>

        <div className="col-lg-9 col-md-8" style={{ marginTop: "94px" }}>
          <div className="mt-3 mb-5">
            <h2 className="h1 mb-0 text-capitalize d-flex align-items-center gap-2">
              <img
                src="https://6valley.6amtech.com/public/assets/back-end/img/add-new-seller.png"
                alt=""
              />
              Product Type Setup
              <span className="badge badge-soft-dark radius-50 fz-12">
                {count}
              </span>
            </h2>
          </div>
          <div className="row mt-4 ">
            <div className="col-md-12">
              <div className="card mb-3">
                <div className="card-body text-start">
                  <form onSubmit={addsize}>
                    <input
                      type="hidden"
                      name="_token"
                      defaultValue="LOivn3m2NU0upgIv2pBhjrFyz9MIByXFPsdKT17p"
                      autoComplete="off"
                    />
                    {/* <ul className="nav nav-tabs w-fit-content mb-4">
                      <li className="nav-item">
                        <span
                          className="nav-link form-system-language-tab cursor-pointer active"
                          id="en-link"
                        >
                          English 
                        </span>
                      </li>
                    </ul> */}
                    <div className="row">
                
                      <div className="col-md-6">
                        <div
                          className="form-group  form-system-language-form"
                          id="en-form"
                        >
                          <label htmlFor="name" className="title-color">
                            Product Type
                            <span className="text-danger">*</span>
                            {/* (EN) */}
                          </label>
                          <input
                            value={sizename}
                            onChange={(e) => {
                              setsizename(e.target.value);
                            }}
                            type="text"
                            name="name[]"
                            className="form-control"
                            id="name"
                            placeholder="Product Type"
                            required
                          />
                        </div>
                      </div>
                    </div>
                    <div className="d-flex gap-3 justify-content-end">
                      {/* <button type="reset" id="reset" className="btn btn-secondary px-4">Reset</button> */}
                      <button type="submit" className="btn btn--primary px-4">
                        Submit
                      </button>
                    </div>
                  </form>
                </div>
              </div>
              <div className="row mt-20 mb-5">
                <div className="col-md-12">
                  <div className="card">
                    <div className="px-3 py-4">
                      <div className="row g-2 flex-grow-1">
                        <div className="col-sm-8 col-md-6 col-lg-4">
                          <form>
                            <div className="input-group input-group-custom input-group-merge">
                              <div className="input-group-prepend">
                                <div className="input-group-text">
                                  <i
                                    class="fa fa-search"
                                    aria-hidden="true"
                                  ></i>
                                </div>
                              </div>
                              <input
                                onChange={handleFilter}
                                id="datatableSearch_"
                                type="search"
                                name="searchValue"
                                className="form-control"
                                placeholder="Search by product type"
                                aria-label="Search by product type"
                                required
                              />
                              <button
                                type="submit"
                                className="btn btn--primary input-group-text"
                              >
                                Search
                              </button>
                            </div>
                          </form>
                        </div>
               
                      </div>
                    </div>
                    <div className="card-body p-0">
                      <div className="table-responsive">
                        {filteredsizeList?.length > 0 ? (
                          <table
                            style={{ textAlign: "left" }}
                            className="table table-hover table-borderless table-thead-bordered table-nowrap table-align-middle card-table w-100"
                          >
                            <thead className="thead-light thead-50 text-capitalize">
                              <tr>
                                <th>SL</th>
                                {/* <th>Brand Logo</th> */}
                                <th>Product Type</th>
                               
                                <th className="text-center"> Action</th>
                              </tr>
                            </thead>
                            <tbody>
                              {filteredsizeList
                                .slice(
                                  (activePage - 1) * itemsPerPage,
                                  activePage * itemsPerPage
                                )
                                .map((sizeelist, index) =>
                                  renderProductData(sizeelist, index)
                                )}
                            </tbody>
                          </table>
                        ) : (
                          <div class="text-center p-4">
                          <img class="mb-3 w-160" src="https://6valley.6amtech.com/public/assets/back-end/img/empty-state-icon/default.png" alt="Image Description"/>
                          <p class="mb-0 order-stats__subtitle">No type found</p>
                          </div>
                        )}
                        <div className="d-flex justify-content-center mt-4">
                          {filteredsizeList?.length > itemsPerPage && (
                            <Pagination
                              activePage={activePage}
                              itemsCountPerPage={itemsPerPage}
                              totalItemsCount={filteredsizeList.length}
                              pageRangeDisplayed={5}
                              onChange={handlePageChange}
                              itemClass="page-item"
                              linkClass="page-link"
                            />
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="table-responsive mt-4">
                      <div className="d-flex justify-content-lg-end"></div>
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

export default Addnewproducttype;
