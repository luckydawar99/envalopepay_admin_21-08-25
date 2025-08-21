import axios from "axios";
import React, { useEffect, useState } from "react";
import secureLocalStorage from "react-secure-storage";
import swal from "sweetalert";
import { Link } from "react-router-dom";
import Pagination from "react-js-pagination";
import ClipLoader from "react-spinners/ClipLoader";

const TransactionPercentage = () => {
  const [lazyCommission, setLazyCommission] = useState("");
  const [quickCommission, setQuickCommission] = useState("");
  const [loading, setLoading] = useState(false);
  const [editId, setEditId] = useState(null);
  const [count, setCount] = useState(0);
  const [activePage, setActivePage] = useState(1);
  const itemsPerPage = 10;
  const [percentagelist, setPercentagelist] = useState([]);

  const token = secureLocalStorage.getItem("adminidtoken");

  const handlePageChange = (pageNumber) => {
    setActivePage(pageNumber);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const data = {
      lazy_commission: parseFloat(lazyCommission),
      quick_commission: parseFloat(quickCommission),
      ...(editId && { id: editId }), // Include ID if in edit mode
    };

    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    try {
      const res = await axios.post(
        `${process.env.REACT_APP_API_KEY}commission/insert`,
        data,
        options
      );

      if (res.data.result === true) {
        swal({
          title: editId ? "Updated!" : "Added!",
          text:
            res.data.message ||
            `Commission ${editId ? "updated" : "added"} successfully`,
          icon: "success",
          button: "OK",
        });
        resetForm();
        fetchpercentage();
      }
    } catch (err) {
      console.error(err);
      swal({
        title: "Error",
        text: err.response?.data?.message || "Operation failed",
        icon: "error",
        button: "OK",
      });
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setLazyCommission("");
    setQuickCommission("");
    setEditId(null);
  };

  const fetchpercentage = async () => {
    try {
      const options = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      const res = await axios.get(
        `${process.env.REACT_APP_API_KEY}commission/get`,
        options
      );

      setPercentagelist(res.data?.data || []);
      setCount(res.data?.data?.length || 0);
    } catch (error) {
      console.error("Error fetching transaction percentage:", error);
    }
  };

  const handleEdit = (commission) => {
    setLazyCommission(commission.lazy_commission);
    setQuickCommission(commission.quick_commission);
    setEditId(commission.id);
  };

  const handleDelete = async (id) => {
    const willDelete = await swal({
      title: "Are you sure?",
      text: "Once deleted, you will not be able to recover this commission!",
      icon: "warning",
      buttons: true,
      dangerMode: true,
    });

    if (willDelete) {
      try {
        const options = {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        };

        const res = await axios.delete(
          `${process.env.REACT_APP_API_KEY}commission/delete/${id}`,
          options
        );

        if (res.data.result === true) {
          swal({
            title: "Deleted!",
            text: res.data.message || "Commission deleted successfully",
            icon: "success",
            button: "OK",
          });
          fetchpercentage();
        }
      } catch (err) {
        console.error(err);
        swal({
          title: "Error",
          text: err.response?.data?.message || "Failed to delete commission",
          icon: "error",
          button: "OK",
        });
      }
    }
  };

  useEffect(() => {
    fetchpercentage();
  }, []);

  const renderCommissionData = (commission, index) => {
    const adjustedIndex = (activePage - 1) * itemsPerPage + index + 1;

    return (
      <tr key={index}>
        <td className="text-align-center">{adjustedIndex}</td>
        <td className="text-align-center">
          {commission?.lazy_commission || "N/A"}
        </td>
        <td className="text-align-center">
          {commission?.quick_commission || "N/A"}
        </td>
        <td className="text-align-center">
          {commission?.created_at
            ? new Date(commission.created_at).toLocaleString()
            : "N/A"}
        </td>
        <td className="d-flex gap-2 justify-content-center">
          <button
            onClick={() => handleEdit(commission)}
            title="Edit"
            className="btn btn-outline-info btn-sm square-btn">
            <i className="fa fa-edit" aria-hidden="true"></i>
          </button>

        </td>
      </tr>
    );
  };

  return (
    <div
      className="container row"
      style={{ paddingLeft: "0px", paddingRight: "0px", marginLeft: "0px" }}>
      <div className="col-lg-3 col-md-4">{/* <Sidebar /> */}</div>

      <div className="col-lg-9 col-md-8" style={{ marginTop: "94px" }}>
        <div className="mt-3 mb-5">
          <h2 className="h1 mb-0 text-capitalize d-flex align-items-center gap-2">
            <img
              width={20}
              src="https://6valley.6amtech.com/public/assets/back-end/img/withdraw-icon.png"
              alt=""
            />
            Transaction Percentage
            <span className="badge badge-soft-dark radius-50"></span>
          </h2>
        </div>

        <div className="card">
          <div className="card-header">
            <h4 className="card-title">
              {editId
                ? "Update Transaction Percentage"
                : "Add Transaction Percentage"}
            </h4>
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <div className="form-group">
                    <label htmlFor="lazyPercentage">Lazy Percentage</label>
                    <input
                      type="number"
                      className="form-control"
                      id="lazyPercentage"
                      value={lazyCommission}
                      onChange={(e) => setLazyCommission(e.target.value)}
                      placeholder="Enter percentage"
                      step="0.01"
                      min="0"
                      max="100"
                      required
                    />
                  </div>
                </div>
                <div className="col-md-6 mb-3">
                  <div className="form-group">
                    <label htmlFor="quickPercentage">Quick Percentage</label>
                    <input
                      type="number"
                      className="form-control"
                      id="quickPercentage"
                      value={quickCommission}
                      onChange={(e) => setQuickCommission(e.target.value)}
                      placeholder="Enter percentage"
                      step="0.01"
                      min="0"
                      max="100"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="text-end gap-3 d-flex justify-content-end ">
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={loading}>
                  {loading ? (
                    <>
                      <span
                        className="spinner-border spinner-border-sm me-1"
                        role="status"
                        aria-hidden="true"></span>
                      {editId ? "Updating..." : "Submitting..."}
                    </>
                  ) : editId ? (
                    "Update"
                  ) : (
                    "Submit"
                  )}
                </button>
                {editId && (
                  <button
                    type="button"
                    className="btn btn-secondary ms-2"
                    onClick={resetForm}
                    disabled={loading}>
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Commission List */}
        <div className="row mb-0">
          <div className="col-md-12">
            <div className="card mt-3">
              <div className="card-header text-capitalize gap-2">
                <h4 className="mb-0 text-nowrap">
                  Transaction Percentage List
                  <span className="badge badge-soft-dark radius-50 fz-12 ml-1">
                    {count}
                  </span>
                </h4>
              </div>
              {loading ? (
                <div className="d-flex justify-content-center align-items-center p-5">
                  <ClipLoader color="#36d7b7" size={50} />
                </div>
              ) : (
                <div className="table-responsive">
                  {percentagelist.length > 0 ? (
                    <table className="table table-hover table-borderless table-thead-bordered table-nowrap table-align-middle card-table text-left">
                      <thead className="thead-light thead-50 text-capitalize">
                        <tr>
                          <th>SL</th>
                          <th className="text-align-center">Lazy Percentage</th>
                          <th className="text-align-center">
                            Quick Percentage
                          </th>
                          <th className="text-align-center">Created At</th>
                          <th className="text-align-center">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {percentagelist
                          .slice(
                            (activePage - 1) * itemsPerPage,
                            activePage * itemsPerPage
                          )
                          .map((commission, index) =>
                            renderCommissionData(commission, index)
                          )}
                      </tbody>
                    </table>
                  ) : (
                    <div className="text-center p-4">
                      <img
                        className="mb-3 w-160"
                        src="https://6valley.6amtech.com/public/assets/back-end/img/empty-state-icon/default.png"
                        alt="No data"
                      />
                      <p className="mb-0 order-stats__subtitle">
                        No Data found
                      </p>
                    </div>
                  )}

                  <div className="d-flex justify-content-center mt-4">
                    {percentagelist.length > itemsPerPage && (
                      <Pagination
                        activePage={activePage}
                        itemsCountPerPage={itemsPerPage}
                        totalItemsCount={percentagelist.length}
                        pageRangeDisplayed={5}
                        onChange={handlePageChange}
                        itemClass="page-item"
                        linkClass="page-link"
                      />
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionPercentage;
