import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from "react-router-dom";
import swal from "sweetalert";
import secureLocalStorage from "react-secure-storage";
import toast, { Toaster } from "react-hot-toast";
import Pagination from "react-js-pagination";
import { DateRangePicker } from 'rsuite';
import ClipLoader from "react-spinners/ClipLoader";
import { FaPlus, FaUserShield } from "react-icons/fa";

const TransactionSupport = () => {
  const [transactionList, setTransactionList] = useState([]);
  const [activePage, setActivePage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [statusFilter, setStatusFilter] = useState('SUCCESS');
  const [count, setCount] = useState(0);
  const [filteredCategoryList, setFilteredCategoryList] = useState([]);
  const [customerlist, setCustomerList] = useState([]);
  const [dateRange, setDateRange] = useState([null, null]);
  const [minAmount, setMinAmount] = useState(0);
  const [maxAmount, setMaxAmount] = useState(1000000); 
  const [isLoading, setIsLoading] = useState(false);
  const [search, setSearch] = useState("");
  let navigate = useNavigate();

  const token = secureLocalStorage.getItem("adminidtoken");

  // Reset page when filters change
  useEffect(() => {
    setActivePage(1);
  }, [search, dateRange]);

  // Fetch on page/filter change
  useEffect(() => {
    getTransactionList();
  }, [activePage, itemsPerPage, dateRange, search]);

  const getTransactionList = () => {
    setIsLoading(true);
    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    const [start, end] = dateRange;

    const params = new URLSearchParams({
      // active: true,
      searchValue: search || '',
      pageNumber: (activePage - 1).toString(),
      pageSize: itemsPerPage.toString(),
    });

    if (start && end) {
      params.append('startDate', start);
      params.append('endDate', end);
    }

    const url = `${process.env.REACT_APP_API_KEY}ticket/getByFilter?${params.toString()}`;
    console.log("Request URL =>", url);

    axios
      .get(url, options)
      .then((res) => {
        console.log(res)
        const transactions = res?.data?.data || {};
        setCount(transactions?.totalElements || 0);
        setTransactionList(transactions?.content);
        setFilteredCategoryList(transactions?.content || []);
        setCustomerList(transactions?.content || []);
      })
      .catch((error) => {
        console.error('Error fetching transaction data', error);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  let unblockcustomer = () => {
    swal({
      title: "Ticket Status Changed",
      icon: "success",
    });
  };

  let unblock = (item) => {
    const data = {
      ticketId: item
    }
    const options = {
      headers: {
        Authorization: `Bearer ${token}`
      }
    };
    axios
      .put(
        `${process.env.REACT_APP_API_KEY}ticket/ticketClose`, data,
        options
      )
      .then((res) => {
        unblockcustomer();
        getTransactionList();
      })
      .catch((error) => { });
  };

  const handlePageChange = (pageNumber) => {
    setActivePage(pageNumber);
  };


  const handleStatusFilterChange = (event) => {
    setStatusFilter(event.target.value);
    setActivePage(1);
  };
    let AddTicketsupport = () => {
    navigate(`/Ticketsupportadd`);
  };

  const renderTransactionData = (transaction, index) => {
    const adjustedIndex = (activePage - 1) * itemsPerPage + index + 1;
    return (
      <tr key={transaction.id}>
        <td className="text-center">{adjustedIndex}</td>
        <td className="text-center">{transaction.generatedId || "-"}</td>
        {/* <td className="text-center">{transaction.name || "-"}</td> */}
        <td className="text-center">{transaction.depName}</td>
        <td className="text-center">{transaction.priority}</td>
        <td className="text-center">{transaction.message}</td>
        <td className="text-center">{transaction.subject}</td>
        <td className="text-center">{transaction?.assignTo || "N/A"}</td>
        <td className="text-center">{transaction?.remark || "N/A"}</td>
        <td className="text-center">{transaction.solutionTime}</td>
        <td className="text-center">{transaction.ticketRaised}</td>
        <td className="text-center">
          {transaction.createDateTime
            ? new Date(transaction.createDateTime).toISOString().split('T')[0]
            : ''}
        </td>
        <td>
          <div onClick={() => unblock(transaction?.ticketId)} className="text-center">
            {transaction?.active === true ? (
              <div className="btn btn-primary">PENDING</div>

            ) : (
              <div className="btn btn-danger">COMPLETED</div>
            )}
          </div>
        </td>
        <td>
          <div className="d-flex justify-content-center gap-2">
            <Link
              to="/chatwithadmin"
              onClick={() => {
                secureLocalStorage.setItem("customerid", transaction?.ticketId);
              }}
              title="View"
              className="btn btn-outline-info btn-sm square-btn"
            >
              <i className="fa fa-eye" aria-hidden="true"></i>
            </Link>

            <Link
              to={"/ticketedit"}
              className="btn btn-outline--primary btn-sm cursor-pointer edit"
              onClick={() => {
                secureLocalStorage.setItem("customerid", transaction?.ticketId);
              }}

              title="Edit">
              <i className="fa fa-pencil-square-o" aria-hidden="true" />
            </Link>
            {/* <a
              // onClick={() => deletebanner()}
              className="btn btn-outline-danger btn-sm cursor-pointer delete"
              title="Delete">
              <i className="fa fa-trash-o" aria-hidden="true" />
            </a>  */}
          </div>
          <form>
            <input
              type="hidden"
              name="_token"
              defaultValue="5201ifIgVXHshEaS9xR5L76fdJ1eBw8H5dYCuDvv"
              autoComplete="off"
            />
            <input type="hidden" name="_method" defaultValue="delete" />
          </form>
        </td>
      </tr>
    );
  };


  return (
    <div>
      <Toaster />
      <div className="container row m-0">
        <div className="col-lg-3 col-md-4">{/* Sidebar if any */}</div>
        <div className="col-lg-9 col-md-8 mt-5">
          <div className="mt-5 mb-5">
            {/* <div className="d-flex justify-content-between align-items-center gap-3 mb-3">
              <h2 className="h1 mb-1 text-capitalize d-flex align-items-center gap-2">
                TICKET SUPPORT
                <span className="badge badge-soft-dark radius-50">{count}</span>
              </h2>
            </div> */}

              <div className="row align-items-center mt-6 mb-3">
                        <div className="col-md-6 col-lg-7 mb-2 mb-md-0">
                          <h1 className="mb-0 pb-0 text-capitalize d-flex align-items-center gap-2">
                          TICKET SUPPORT
                          </h1>
                        </div>
            
                        <div className="col-md-6 col-lg-5">
                          <div className="d-flex justify-content-end">
                            <button
                              onClick={AddTicketsupport}
                              className="btn btn--primary text-nowrap text-capitalize gap-2 d-flex align-items-center">
                              <FaPlus />
                              Add New Ticket
                            </button>
                          </div>
                        </div>
                      </div>

            <div className="card">
              <div className="px-3 py-3">
                <div className="row gy-2 align-items-center">
                  <div className="col-sm-8 col-md-6 col-lg-4">
                    <div className="input-group input-group-merge input-group-custom">
                      <div className="input-group-prepend">
                        <div className="input-group-text">
                          <i className="fa fa-search" aria-hidden="true"></i>
                        </div>
                      </div>
                      <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        type="search"
                        name="searchValue"
                        className="form-control"
                        placeholder="Search here......"
                        aria-label="Search orders"
                      />
                      <button
                        type="button"
                        className="btn btn--primary"
                        onClick={getTransactionList}
                      >
                        Search
                      </button>
                    </div>
                  </div>
                  <div className="col-auto">
                    <DateRangePicker
                      onChange={(range) => {
                        if (range && Array.isArray(range)) {
                          const [start, end] = range;

                          const isValidStart = start instanceof Date && !isNaN(start);
                          const isValidEnd = end instanceof Date && !isNaN(end);

                          if (isValidStart && isValidEnd) {
                            const formatDate = (date) =>
                              date.getFullYear() +
                              '-' +
                              String(date.getMonth() + 1).padStart(2, '0') +
                              '-' +
                              String(date.getDate()).padStart(2, '0');

                            const startFormatted = formatDate(start);
                            const endFormatted = formatDate(end);

                            setDateRange([startFormatted, endFormatted]);
                          } else {
                            setDateRange([null, null]);
                          }
                        } else {
                          setDateRange([null, null]);
                        }
                      }}
                    />

                  </div>
                </div>
              </div>
              {isLoading ? (
                <div className="d-flex justify-content-center align-items-center p-5">
                  <ClipLoader
                    visible={true}
                    height="80"
                    width="80"
                    ariaLabel="magnifying-glass-loading"
                    wrapperStyle={{}}
                    wrapperClass="magnifying-glass-wrapper"
                    color="#36d7b7" size={50}
                  />
                </div>

              ) : (
                <div className="table-responsive">
                  {filteredCategoryList.length > 0 ? (
                    <table className="table table-hover table-borderless table-thead-bordered table-nowrap table-align-middle card-table w-100">
                      <thead className="thead-light thead-50 text-capitalize">
                        <tr>
                          <th>SR NO.</th>
                          <th>TICKET ID</th>
                          {/* <th>NAME</th> */}
                          <th>DEPARTMENT NAME</th>
                          <th>PRIORITY</th>
                          <th>MESSAGE</th>
                          <th>SUBJECT</th>
                          <th>ASSIGN TO</th>
                          <th>REMARK</th>
                          <th>SOLUTION TIME</th>
                          <th>TICKET RAISED</th>
                          <th>CREATED DATE</th>
                          <th>STATUS</th>
                          <th>ACTION</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredCategoryList.map((transaction, index) =>
                          renderTransactionData(transaction, index)
                        )}
                      </tbody>
                    </table>
                  ) : (
                    <div className="text-center p-4">
                      <img
                        className="mb-3 w-160"
                        src="https://6valley.6amtech.com/public/assets/back-end/img/empty-state-icon/default.png"
                        alt="No Data"
                      />
                      <p className="mb-0 order-stats__subtitle">No Data found</p>
                    </div>
                  )}

                  <div className="d-flex justify-content-center mt-4">
                    {count > itemsPerPage && (
                      <Pagination
                        activePage={activePage}
                        itemsCountPerPage={itemsPerPage}
                        totalItemsCount={count}
                        pageRangeDisplayed={5}
                        onChange={handlePageChange}
                        itemClass="page-item"
                        linkClass="page-link"
                      />
                    )}
                  </div>
                </div>)}
              <div className="table-responsive mt-4">
                <div className="px-4 d-flex justify-content-lg-end"></div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div >
  );
};

export default TransactionSupport;