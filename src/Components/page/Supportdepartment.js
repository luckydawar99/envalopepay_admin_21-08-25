import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import swal from "sweetalert";
import axios from "axios";
import secureLocalStorage from "react-secure-storage";
import toast, { Toaster } from "react-hot-toast";
import { saveAs } from "file-saver";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import "jspdf-autotable";

const Supportdepartment = () => {
  let navigate = useNavigate();
  const [bannerlist, setBannerlist] = useState([]);
  const [supportlist, setsupportlist] = useState([]);
  const [activePage, setActivePage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [nameofdep, setnameofdep] = useState("");
  const [idofdep, setidofdep] = useState("");
  const [departmentname, setdepartmentname] = useState("");
  const [departmentid, setdepartmentid] = useState("");
  const [statuss, setstatuss] = useState(true);
  const [departmentactive, setdepartmentactive] = useState(false);
  const [depid, setdepid] = useState(null);

  const token = secureLocalStorage.getItem("adminidtoken");

  const updated = (e) => {
    e.preventDefault();
    const formData = {
      id: depid,
      departmentId: departmentid,
      departmentName: departmentname,
      active: departmentactive,
    };
    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    };
    axios
      .put(
        `${process.env.REACT_APP_API_KEY}supportDepartment/update`,
        formData,
        options
      )
      .then((res) => {
        toast.success(res.data.message);
        getsupportdepatmentlist();
        setstatuss(true);
      })
      .catch((error) => {
        console.log(error);
        toast.error("Failed to update department");
      });
    setdepid("");
    setdepartmentname("");
    setdepartmentid("");
  };

  // get support department list
  useEffect(() => {
    getsupportdepatmentlist();
  }, []);

  const getsupportdepatmentlist = () => {
    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    };
    axios
      .get(`${process.env.REACT_APP_API_KEY}supportDepartment/getAll`, options)
      .then((res) => {
        setsupportlist(res.data.data);
        setBannerlist(res.data.data);
      })
      .catch((error) => {
        console.log(error);
        toast.error("Failed to fetch department list");
      });
  };

  const remove = () => {
    setnameofdep("");
    setidofdep("");
  };

  // insert support department
  const submitdata = (e) => {
    e.preventDefault();
    const formData = {
      departmentId: idofdep,
      departmentName: nameofdep,
    };
    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    };
    axios
      .post(
        `${process.env.REACT_APP_API_KEY}supportDepartment/insert`,
        formData,
        options
      )
      .then((res) => {
        toast.success(res?.data?.message);
        getsupportdepatmentlist();
      })
      .catch((error) => {
        console.log(error);
        toast.error("Failed to add department");
      });
    setnameofdep("");
    setidofdep("");
  };

  let deletebanner = (item) => {
    swal({
      title: "Are you sure?",
      text: "Once deleted, you will not be able to recover this department!",
      icon: "warning",
      buttons: true,
      dangerMode: true,
    }).then((willDelete) => {
      if (willDelete) {
        let options = {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        };
        axios
          .delete(
            `${process.env.REACT_APP_API_KEY}supportDepartment/delete/${item}`,
            options
          )
          .then((res) => {
            getsupportdepatmentlist();
            swal("Department has been deleted!", {
              icon: "success",
            });
          })
          .catch((error) => {
            swal("Failed to delete department", {
              icon: "error",
            });
          });
      } else {
        swal("Your department is safe!");
      }
    });
  };

  const activedeactive = (item) => {
    let options = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios
      .get(
        `${process.env.REACT_APP_API_KEY}support/changeDepartmentStatusById/${item}`,
        options
      )
      .then((res) => {
        toast.success(res.data.message);
        getsupportdepatmentlist();
      })
      .catch((error) => {
        toast.error("Failed to change status");
      });
  };

  const handleItemsPerPageChange = (event) => {
    setItemsPerPage(parseInt(event.target.value));
    setActivePage(1);
  };

  const handlePageChange = (pageNumber) => {
    setActivePage(pageNumber);
  };

  const exportToExcel = () => {
    const dataSet = bannerlist.map((bannerdata, index) => ({
      "Sr No.": (activePage - 1) * itemsPerPage + index + 1,
      DepId: bannerdata?.departmentId,
      "Dep Name": bannerdata?.departmentName,
    }));

    const worksheet = XLSX.utils.json_to_sheet(dataSet);
    const workbook = {
      Sheets: { data: worksheet },
      SheetNames: ["data"],
    };
    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });
    const data = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(data, "Department_list.xlsx");
  };

  const downloadPDF = () => {
    const doc = new jsPDF();
    const tableColumn = ["Sr No.", "DepId", "Dep Name"];
    const tableRows = [];

    bannerlist.forEach((bannerdata, index) => {
      const customerData = [
        (activePage - 1) * itemsPerPage + index + 1,
        bannerdata?.departmentId,
        bannerdata?.departmentName,
      ];
      tableRows.push(customerData);
    });

    doc.autoTable({
      head: [tableColumn],
      body: tableRows,
      startY: 20,
    });

    doc.text("Department List", 14, 15);
    doc.save("department_list.pdf");
  };

  const renderBannerData = (bannerdata, index) => {
    const adjustedIndex = (activePage - 1) * itemsPerPage + index + 1;
    return (
      <tr key={`data-${index}`}>
        <td className="text-center">{adjustedIndex}</td>
        <td className="text-center">{bannerdata?.departmentId}</td>
        <td className="text-center text-capitalize">
          {bannerdata?.departmentName}
        </td>
        <td className="text-center">
          {bannerdata?.updatedAt
            ? new Date(bannerdata.updatedAt).toLocaleString("en-US", {
                year: "numeric",
                month: "2-digit",
                day: "2-digit",
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: false,
              })
            : "N/A"}
        </td>

        {bannerdata?.active !== true ? (
          <td className="text-center">
            <span className="badge badge-soft-danger">Deactive</span>
          </td>
        ) : (
          <td className="text-center">
            <span className="badge badge-soft-success">Active</span>
          </td>
        )}

        <td className="text-center">
          <form className="banner_status_form">
            <label className="switcher mx-auto">
              <input
                type="checkbox"
                className="switcher_input"
                checked={bannerdata?.active}
                onChange={() => activedeactive(bannerdata?.id)}
              />
              <span className="switcher_control" />
            </label>
          </form>
        </td>
        <td>
          <div className="d-flex gap-10 justify-content-center">
            <button
              onClick={() => {
                setstatuss(false);
                setdepid(bannerdata?.id);
                setdepartmentid(bannerdata?.departmentId);
                setdepartmentname(bannerdata?.departmentName);
                setdepartmentactive(bannerdata?.active);
              }}
              className="btn btn-outline-primary btn-sm cursor-pointer edit"
              title="Edit">
              <i className="fa fa-pencil-square-o" aria-hidden="true" />
            </button>
            <button
              onClick={() => {
                deletebanner(bannerdata?.id);
              }}
              className="btn btn-outline-danger btn-sm cursor-pointer delete"
              title="Delete">
              <i className="fa fa-trash-o" aria-hidden="true" />
            </button>
          </div>
        </td>
      </tr>
    );
  };

  return (
    <div>
      <Toaster />
      <div className="container-fluid">
        <div className="row">
          <div className="col-lg-3 col-md-4">{/* <Sidebarr /> */}</div>
          <div className="col-lg-9 col-md-8" style={{ marginTop: "94px" }}>
            <div className="mt-3 mb-5">
              <div className="d-flex justify-content-between align-items-center gap-3 mb-3">
                <h2 className="h1 mb-1 text-capitalize d-flex align-items-center gap-2">
                  SUPPORT CATEGORY{" "}
                  <span className="badge badge-soft-dark radius-50">
                    {bannerlist?.length}
                  </span>
                </h2>
              </div>
              <div className="row mb-3">
                <div className="col-md-12">
                  <div className="card">
                    <div className="card-body" style={{ textAlign: "left" }}>
                      {statuss === false ? (
                        <form onSubmit={updated}>
                          <input type="hidden" />
                          <div className="row">
                            <div className="col-lg-6 d-flex gap-3">
                              <div className="w-100">
                                <div className="form-group lang_form">
                                  <label
                                    className="title-color"
                                    htmlFor="exampleFormControlInput1">
                                    ENTER CATEGORY NAME
                                    <span className="text-danger">*</span>
                                  </label>
                                  <input
                                    value={departmentname}
                                    type="text"
                                    name="name"
                                    className="form-control"
                                    placeholder="ENTER CATEGORY NAME"
                                    required
                                    onChange={(e) => {
                                      setdepartmentname(e.target.value);
                                    }}
                                  />
                                </div>
                              </div>
                            </div>

                            <div className="col-lg-6 d-flex gap-3">
                              <div className="w-100">
                                <div className="form-group lang_form">
                                  <label
                                    className="title-color"
                                    htmlFor="exampleFormControlInput1">
                                    ENTER CATEGORY ID
                                    <span className="text-danger">*</span>
                                  </label>
                                  <input
                                    value={departmentid}
                                    type="text"
                                    name="departmentId"
                                    className="form-control"
                                    placeholder="ENTER CATEGORY ID"
                                    required
                                    onChange={(e) => {
                                      setdepartmentid(e.target.value);
                                    }}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="d-flex flex-wrap gap-2 justify-content-end">
                            <button
                              type="button"
                              onClick={() => setstatuss(true)}
                              className="btn btn-secondary">
                              Cancel
                            </button>
                            <button type="submit" className="btn btn-primary">
                              Update
                            </button>
                          </div>
                        </form>
                      ) : null}
                      <form onSubmit={submitdata}>
                        <div className="row">
                          <div className="col-lg-6 d-flex gap-3">
                            <div className="w-100">
                              <div className="form-group lang_form">
                                <label
                                  className="title-color"
                                  htmlFor="exampleFormControlInput1">
                                  ENTER CATEGORY NAME
                                  <span className="text-danger">*</span>
                                </label>
                                <input
                                  value={nameofdep}
                                  type="text"
                                  name="name"
                                  className="form-control"
                                  placeholder="ENTER CATEGORY NAME"
                                  required
                                  onChange={(e) => {
                                    setnameofdep(e.target.value);
                                  }}
                                />
                              </div>
                            </div>
                          </div>
                          <div className="col-lg-6 d-flex gap-3">
                            <div className="w-100">
                              <div className="form-group lang_form">
                                <label
                                  className="title-color"
                                  htmlFor="exampleFormControlInput1">
                                  ENTER CATEGORY ID
                                  <span className="text-danger">*</span>
                                </label>
                                <input
                                  value={idofdep}
                                  type="text"
                                  name="departmentId"
                                  className="form-control"
                                  placeholder="ENTER CATEGORY ID"
                                  required
                                  onChange={(e) => {
                                    setidofdep(e.target.value);
                                  }}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="d-flex flex-wrap gap-2 justify-content-end">
                          <button
                            type="button"
                            onClick={remove}
                            className="btn btn-secondary px-5">
                            Reset
                          </button>
                          <button type="submit" className="btn btn-primary">
                            Submit
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
              <div className="row" id="banner-table">
                <div className="col-md-12">
                  <div className="card">
                    <div className="px-3 py-3">
                      <div className="row gy-2 align-items-center">
                        <div className="col-sm-4 col-md-4 col-lg-4">
                          CATEGORY LIST{" "}
                          <span className="badge badge-soft-dark radius-50 fz-12">
                            {bannerlist?.length}
                          </span>
                        </div>
                        <div className="col-sm-8 col-md-8 col-lg-8 d-flex justify-content-end flex-wrap">
                          <div className="form-group">
                            <label>SELECT NO.</label>
                            <select
                              className="form-control"
                              value={itemsPerPage}
                              onChange={handleItemsPerPageChange}>
                              <option value="10">10</option>
                              <option value="25">25</option>
                              <option value="50">50</option>
                              <option value="100">100</option>
                              <option value="200">200</option>
                              <option value="1000">1000</option>
                            </select>
                          </div>
                          &nbsp;
                          <div className="form-group">
                            <label>DOWNLOAD</label>
                            <select
                              className="form-control"
                              onChange={(e) => {
                                if (e.target.value === "excel") {
                                  exportToExcel();
                                } else if (e.target.value === "pdf") {
                                  downloadPDF();
                                }
                              }}>
                              <option value="">Download Format</option>
                              <option value="excel">EXCEL</option>
                              <option value="pdf">PDF</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="table-responsive">
                      <table
                        style={{ textAlign: "left" }}
                        className="table table-hover table-borderless table-thead-bordered table-nowrap table-align-middle card-table w-100">
                        <thead className="thead-light thead-50 text-capitalize">
                          <tr>
                            <th className="pl-xl-5">SR NO.</th>
                            <th>DEPT ID</th>
                            <th>DEPT NAME</th>
                            <th>CREATE DATE&TIME</th>
                            <th>STATUS</th>
                            <th>ACTIVATE&DEACTIVATE</th>
                            <th>ACTION</th>
                          </tr>
                        </thead>
                        <tbody>
                          {bannerlist
                            .slice(
                              (activePage - 1) * itemsPerPage,
                              activePage * itemsPerPage
                            )
                            .map((bannerdata, index) =>
                              renderBannerData(bannerdata, index)
                            )}
                        </tbody>
                      </table>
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

export default Supportdepartment;


// import React, { useEffect, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import Header from "../Header";
// import swal from "sweetalert";
// import Sidebarr from "../Sidebar";
// import axios from "axios";
// import secureLocalStorage from "react-secure-storage";
// import toast, { Toaster } from "react-hot-toast";
// // import Pagination from "react-js-pagination";
// // import ReactPlayer from "react-player";
// import { saveAs } from "file-saver";
// import * as XLSX from "xlsx";
// import jsPDF from "jspdf";
// import "jspdf-autotable";
// import { use } from "react";
// const Supportdepartment = () => {
//   let navigate = useNavigate();
//   const [bannerlist, setBannerlist] = useState([]);
//   const [supportlist, setsupportlist] = useState([]);
//   const [activePage, setActivePage] = useState(1);
//   const [itemsPerPage, setItemsPerPage] = useState(10);
//   const [nameofdep, setnameofdep] = useState();
//   const [idofdep, setidofdep] = useState();
//   const [departmentname, setdepartmentname] = useState("");
//   const [departmentid, setdepartmentid] = useState(null);
//   const [statuss, setstatuss] = useState(true);
//   const [departmentactive, setdepartmentactive] = useState();
//   const [depid, setdepid] = useState(null);
 

//   const token = secureLocalStorage.getItem("adminidtoken");

//   const updated = (e) => {
//     e.preventDefault();
//     const formData = {
//       id: depid,
//       departmentId: departmentid,
//       departmentName: departmentname,
//       active: departmentactive,
//     };
//     const options = {
//       headers: {
//         Authorization: `Bearer ${token}`,
//         "Content-Type": "application/json",
//       },
//     };
//     axios
//       .put(
//         `${process.env.REACT_APP_API_KEY}supportDepartment/update`,
//         formData,
//         options
//       )
//       .then((res) => {
//         toast.success(res.data.message);
//         getsupportdepatmentlist();
//         // getBannerlist();
//         setstatuss(true);
//       })
//       .catch((error) => {
//         console.log(error);
//       });
//       setdepid("");
//     setdepartmentname("");
//     setdepartmentid("");
//   };
//   // get support depatment list
//   useEffect(() => {
//     getsupportdepatmentlist();
//   }, []);

//   const getsupportdepatmentlist = () => {
//     const options = {
//       headers: {
//         Authorization: `Bearer ${token}`,
//         "Content-Type": "application/json",
//       },
//     };
//     axios
//       .get(`${process.env.REACT_APP_API_KEY}supportDepartment/getAll`, options)
//       .then((res) => {
//         console.log(res);
//         setsupportlist(res.data.data);
//         setBannerlist(res.data.data);
//       })
//       .catch((error) => {
//         console.log(error);
//       });
//   };
//   console.log("supportlist", supportlist);

//   const remove = () => {
//     setnameofdep("");
//   };

//   // insert support department
//   const submitdata = (e) => {
//     e.preventDefault();
//     const formData = new FormData();
//     formData.append("departmentId", idofdep);
//     formData.append("departmentName", nameofdep);
//     const options = {
//       headers: {
//         Authorization: `Bearer ${token}`,
//         "Content-Type": "application/json",
//       },
//     };
//     axios
//       .post(
//         `${process.env.REACT_APP_API_KEY}supportDepartment/insert`,
//         formData,
//         options
//       )
//       .then((res) => {
//         // getBannerlist();
//         toast.success(res?.data?.message);
//         getsupportdepatmentlist();
//       })
//       .catch((error) => {
//         console.log(error);
//       });
//     setnameofdep("");
//     setidofdep("");
//   };

//   let banneredit = () => {
//     navigate(`/editbannerlist`);
//   };

//   let deletebanner = (item) => {
//     swal({
//       title: "Are you sure?",
//       text: "Once deleted, you will not be able to recover this department!",
//       icon: "warning",
//       buttons: true,
//       dangerMode: true,
//     }).then((willDelete) => {
//       if (willDelete) {
//         let deletebannerimage = () => {
//           let options = {
//             headers: {
//               Authorization: token,
//             },
//           };
//           axios
//             .delete(
//               `${process.env.REACT_APP_API_KEY}admin/suuport/deleteDepartmentById/${item}`,
//               options
//             )
//             .then((res) => {
//               // getBannerlist();
//             })
//             .catch((error) => {});
//         };
//         deletebannerimage();
//         swal("Poof! Your department file has been deleted!", {
//           icon: "success",
//         });
//       } else {
//         swal("Your department is safe!");
//       }
//     });
//   };


//   const activedeactive = (item) => {
//     let options = {
//       headers: {
//         Authorization: token,
//       },
//     };
//     axios
//       .get(
//         `${process.env.REACT_APP_API_KEY}admin/support/changeDepartmentStatusById/${item}`,
//         {},
//         options
//       )
//       .then((res) => {
//         toast.success(res.data.message);
//         // getBannerlist();
//       })
//       .catch((error) => {});
//   };

//   const handleItemsPerPageChange = (event) => {
//     setItemsPerPage(parseInt(event.target.value));
//     setActivePage(1);
//   };

//   const handlePageChange = (pageNumber) => {
//     setActivePage(pageNumber);
//   };

//   const exportToExcel = () => {
//     const dataSet = bannerlist.map((bannerdata, index) => ({
//       "Sr No.": (activePage - 1) * itemsPerPage + index + 1,
//       DepId: bannerdata?.depId,
//       "Dep Name": bannerdata?.depName,
//     }));

//     const worksheet = XLSX.utils.json_to_sheet(dataSet);
//     const workbook = {
//       Sheets: { data: worksheet },
//       SheetNames: ["data"],
//     };
//     const excelBuffer = XLSX.write(workbook, {
//       bookType: "xlsx",
//       type: "array",
//     });
//     const data = new Blob([excelBuffer], { type: "application/octet-stream" });
//     saveAs(data, "Department_list.xlsx");
//   };

//   const downloadPDF = () => {
//     const doc = new jsPDF();
//     const tableColumn = ["Sr No.", "DepId", "Dep Name"];
//     const tableRows = [];

//     bannerlist.forEach((bannerdata, index) => {
//       const customerData = [
//         (activePage - 1) * itemsPerPage + index + 1,
//         bannerdata?.depId,
//         bannerdata?.depName,
//       ];
//       tableRows.push(customerData);
//     });

//     doc.autoTable({
//       head: [tableColumn],
//       body: tableRows,
//       startY: 20,
//     });

//     doc.text("Department List", 14, 15);
//     doc.save("department_list.pdf");
//   };

//   const renderBannerData = (bannerdata, index) => {
//     const adjustedIndex = (activePage - 1) * itemsPerPage + index + 1;
//     return (
//       <tr id={`data-${index}`}>
//         <td className="text-center">{adjustedIndex}</td>
//         <td className="text-center">{bannerdata?.departmentId}</td>
//         <td className="text-center text-capitalize">
//           {bannerdata?.departmentName}
//         </td>
//         <td className="text-center">
//           {bannerdata?.updatedAt
//             ? new Date(bannerdata.updatedAt).toLocaleString("en-US", {
//                 year: "numeric",
//                 month: "2-digit",
//                 day: "2-digit",
//                 hour: "2-digit",
//                 minute: "2-digit",
//                 second: "2-digit",
//                 hour12: false,
//               })
//             : "N/A"}
//         </td>

//         {bannerdata?.active != true ? (
//           <td className="text-center">
//             <span className="badge badge-soft-danger">Deactive</span>
//           </td>
//         ) : (
//           <td className="text-center">
//             <span className="badge badge-soft-success">Active</span>
//           </td>
//         )}

//         {bannerdata?.active != true ? (
//           <td className="text-center">
//             <form className="banner_status_form">
//               <input type="hidden" />
//               <input type="hidden" name="id" />
//               <label className="switcher mx-auto">
//                 <input
//                   type="checkbox"
//                   className="switcher_input"
//                   name="status"
//                   onChange={() => activedeactive(bannerdata?.id)}
//                 />
//                 <span className="switcher_control" />
//               </label>
//             </form>
//           </td>
//         ) : (
//           <td className="text-center">
//             <form className="banner_status_form">
//               <input type="hidden" />
//               <input type="hidden" name="id" />
//               <label className="switcher mx-auto">
//                 <input
//                   id="coupon_status9"
//                   name="status"
//                   defaultValue={1}
//                   defaultChecked
//                   type="checkbox"
//                   className="switcher_input"
//                   onChange={() => activedeactive(bannerdata?.id)}
//                 />
//                 <span className="switcher_control" />
//               </label>
//             </form>
//           </td>
//         )}
//         <td>
//           <div className="d-flex gap-10 justify-content-center">
//             <a
//               href="#"
//               onClick={() => {
//                 setstatuss(true);
//                 setdepid(bannerdata?.id);
//                 setdepartmentid(bannerdata?.departmentId);
//                 setdepartmentname(bannerdata?.departmentName);
//                 setdepartmentactive(bannerdata?.active);
//               }}
//               className="btn btn-outline--primary btn-sm cursor-pointer edit"
//               title="Edit">
//               <i className="fa fa-pencil-square-o" aria-hidden="true" />
//             </a>
//             <a
//               onClick={() => {
//                 deletebanner(bannerdata?.id);
//               }}
//               className="btn btn-outline-danger btn-sm cursor-pointer delete"
//               title="Delete"
//               id={index + 1}>
//               <i className="fa fa-trash-o" aria-hidden="true" />
//             </a>
//           </div>
//         </td>
//       </tr>
//     );
//   };
//   return (
//     <div>
//       <Toaster />
//       <div
//         className="container row"
//         style={{ paddingLeft: "0px", paddingRight: "0px", marginLeft: "0px" }}>
//         <div className="col-lg-3 col-md-4">{/* <Sidebarr /> */}</div>
//         <div className="col-lg-9 col-md-8" style={{ marginTop: "94px" }}>
//           <div className="mt-3 mb-5">
//             <div className="d-flex justify-content-between align-items-center gap-3 mb-3">
//               <h2 className="h1 mb-1 text-capitalize d-flex align-items-center gap-2">
//                 {/* <img width={20} src="assets/ticket.png" alt="Banner icon" /> */}
//                 SUPPORT CATEGORY{" "}
//                 <span className="badge badge-soft-dark radius-50">
//                   {bannerlist?.length}
//                 </span>
//               </h2>
//             </div>
//             <div className="row mb-3">
//               <div className="col-md-12">
//                 <div className="card">
//                   <div className="card-body" style={{ textAlign: "left" }}>
//                     {/* <h4 class="mb-3 text-capitalize">ADD DEPARTMENT</h4> */}
//                     {statuss == false ? (
//                       <form onSubmit={updated}>
//                         <input type="hidden" />
//                         <div className="row">
//                           <div className=" col-lg-6 d-flex gap-3">
//                             <div className="w-100">
//                               <div
//                                 className="form-group  lang_form"
//                                 id="en-form">
//                                 <label
//                                   className="title-color"
//                                   htmlFor="exampleFormControlInput1">
//                                   ENTER CATEGORY NAME
//                                   <span className="text-danger">*</span>
//                                 </label>
//                                 <input
//                                   value={departmentname}
//                                   type="text"
//                                   name="name[]"
//                                   className="form-control"
//                                   placeholder="ENTER CATEGORY NAME"
//                                   required
//                                   onChange={(e) => {
//                                     setdepartmentname(e.target.value);
//                                   }}
//                                 />
//                               </div>
//                             </div>
//                           </div>

//                           <div className=" col-lg-6 d-flex gap-3">
//                             <div className="w-100">
//                               <div
//                                 className="form-group  lang_form"
//                                 id="en-form">
//                                 <label
//                                   className="title-color"
//                                   htmlFor="exampleFormControlInput1">
//                                   ENTER CATEGORY ID
//                                   <span className="text-danger">*</span>
//                                 </label>
//                                 <input
//                                   value={departmentid}
//                                   type="text"
//                                   name="name[]"
//                                   className="form-control"
//                                   placeholder="ENTER CATEGORY ID"
//                                   required
//                                   onChange={(e) => {
//                                     setdepartmentid(e.target.value);
//                                   }}
//                                 />
//                               </div>
//                             </div>
//                           </div>
//                         </div>
//                         <div className="d-flex flex-wrap gap-2 justify-content-end">
//                           <button type="submit" className="btn btn--primary">
//                             Update
//                           </button>
//                         </div>
//                       </form>
//                     ) : null}
//                     <form onSubmit={submitdata}>
//                       <input type="hidden" />
//                       <div className="row">
//                         <div className=" col-lg-6 d-flex gap-3">
//                           <div className="w-100">
//                             <div className="form-group  lang_form" id="en-form">
//                               <label
//                                 className="title-color"
//                                 htmlFor="exampleFormControlInput1">
//                                 ENTER CATEGORY NAME
//                                 <span className="text-danger">*</span>
//                               </label>
//                               <input
//                                 value={nameofdep}
//                                 type="text"
//                                 name="name[]"
//                                 className="form-control"
//                                 placeholder="ENTER CATEGORY NAME"
//                                 required
//                                 onChange={(e) => {
//                                   setnameofdep(e.target.value);
//                                 }}
//                               />
//                             </div>
//                           </div>
//                         </div>
//                         <div className=" col-lg-6 d-flex gap-3">
//                           <div className="w-100">
//                             <div className="form-group  lang_form" id="en-form">
//                               <label
//                                 className="title-color"
//                                 htmlFor="exampleFormControlInput1">
//                                 ENTER CATEGORY ID
//                                 <span className="text-danger">*</span>
//                               </label>
//                               <input
//                                 value={idofdep}
//                                 type="text"
//                                 name="name[]"
//                                 className="form-control"
//                                 placeholder="ENTER CATEGORY ID"
//                                 required
//                                 onChange={(e) => {
//                                   setidofdep(e.target.value);
//                                 }}
//                               />
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                       <div className="d-flex flex-wrap gap-2 justify-content-end">
//                         <a
//                           onClick={remove}
//                           href="#"
//                           className="btn btn-secondary px-5">
//                           Reset
//                         </a>
//                         <button type="submit" className="btn btn--primary">
//                           Submit
//                         </button>
//                       </div>
//                     </form>
//                   </div>
//                 </div>
//               </div>
//             </div>
//             <div className="row" id="banner-table">
//               <div className="col-md-12">
//                 <div className="card">
//                   <div className="px-3 py-3">
//                     <div className="row gy-2 align-items-center">
//                       <div className="col-sm-4 col-md-4 col-lg-4">
//                         CATEGORY LIST{" "}
//                         <span className="badge badge-soft-dark radius-50 fz-12">
//                           {bannerlist?.length}
//                         </span>
//                       </div>
//                       <div className="col-sm-8 col-md-8 col-lg-8 d-flex justify-content-end flex-wrap">
//                         <div className="form-group ">
//                           <label>SELECT NO.</label>
//                           <select
//                             className="form-control"
//                             id="itemsPerPage"
//                             value={itemsPerPage}
//                             onChange={handleItemsPerPageChange}>
//                             <option value="10">10</option>
//                             <option value="25">25</option>
//                             <option value="50">50</option>
//                             <option value="100">100</option>
//                             <option value="200">200</option>
//                             <option value="1000">1000</option>
//                           </select>
//                         </div>
//                         &nbsp;
//                         <div className="form-group ">
//                           <label>DOWNLOAD</label>
//                           <select
//                             className="form-control"
//                             id="downloadFormat"
//                             onChange={(e) => {
//                               if (e.target.value === "excel") {
//                                 exportToExcel();
//                               } else if (e.target.value === "pdf") {
//                                 downloadPDF();
//                               }
//                             }}>
//                             <option value="">Download Format</option>
//                             <option value="excel">EXCEL</option>
//                             <option value="pdf">PDF</option>
//                           </select>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                   <div className="table-responsive">
//                     <table
//                       id="columnSearchDatatable"
//                       style={{ textAlign: "left" }}
//                       className="table table-hover table-borderless table-thead-bordered table-nowrap table-align-middle card-table w-100">
//                       <thead className="thead-light thead-50 text-capitalize">
//                         <tr>
//                           <th className="pl-xl-5">SR NO.</th>
//                           <th>DEPT ID</th>
//                           <th>DEPT NAME</th>
//                           <th>CREATE DATE&TIME</th>
//                           {/* <th>LAST UPDATE DATE&TIME</th> */}
//                           <th>STATUS</th>
//                           <th>ACTIVATE&DEACTIVATE</th>
//                           <th>ACTION</th>
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {bannerlist
//                           .slice(
//                             (activePage - 1) * itemsPerPage,
//                             activePage * itemsPerPage
//                           )
//                           .map((bannerdata, index) => {
//                             return renderBannerData(bannerdata, index);
//                           })}
//                       </tbody>
//                     </table>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };
// export default Supportdepartment;
