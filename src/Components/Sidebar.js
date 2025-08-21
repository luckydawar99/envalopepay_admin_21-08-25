import React, { useEffect, useState } from "react";
import "./sidebar.css";
import { Link, useNavigate } from "react-router-dom";
import "./manubar.css";
import { Sidebar, Menu, MenuItem, SubMenu } from "react-pro-sidebar";
import {
  MdFeedback,
  MdLocalOffer,
  MdProductionQuantityLimits,
} from "react-icons/md";
import { MdDiscount } from "react-icons/md";
import { GrTransaction } from "react-icons/gr";
import { MdPayments } from "react-icons/md";
import { MdSubscriptions } from "react-icons/md";
import { MdReviews } from "react-icons/md";
import { MdOutlineTask } from "react-icons/md";
import { IoMdNotifications } from "react-icons/io";
import { FaRocketchat } from "react-icons/fa";
import { BiCategory, BiMoneyWithdraw } from "react-icons/bi";
import { CiBank } from "react-icons/ci";
import { FaShoppingBag } from "react-icons/fa";
import { TbBrandProducthunt } from "react-icons/tb";
import { TbTruckDelivery } from "react-icons/tb";
import { PiFlagBannerFill } from "react-icons/pi";
import { IoChatboxEllipses } from "react-icons/io5";
import { FaUser } from "react-icons/fa";
import {
  BsPersonBadge,
  BsShieldLock,
  BsPersonGear,
  BsPeople,
} from "react-icons/bs";
import { MdAdminPanelSettings } from "react-icons/md";
import { MdOutlineBrandingWatermark } from "react-icons/md";
import { IoMdSettings } from "react-icons/io";
import secureLocalStorage from "react-secure-storage";

const Sidebarr = (props) => {
  let navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [data, setData] = useState({});
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      setScreenWidth(window.innerWidth);
      // Automatically collapse sidebar on small screens
      if (window.innerWidth < 768) {
        setSidebarCollapsed(true);
      } else {
        setSidebarCollapsed(false);
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize(); // Call initially

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Toggle sidebar
  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  // Get access routes from storage
  useEffect(() => {
    const timeout = setTimeout(() => {
      const routes = secureLocalStorage.getItem("accessRoutes");
      setData(routes ? JSON.parse(routes) : {});
    }, 500);

    return () => clearTimeout(timeout);
  }, []);

  const removeSpaceFromRoutes = (routes) => {
    return routes.map((route) => route.trim().replace(/\s+/g, ""));
  };

  const renderMenuItems = (items, basePath) => {
    const cleanedItems = removeSpaceFromRoutes(items);

    return cleanedItems?.map((cleanedPath, index) => (
      <MenuItem
        key={cleanedPath}
        icon={
          <i
            className="fa fa-circle"
            style={{ color: "white", fontSize: "5px" }}
            aria-hidden="true"
          ></i>
        }
        style={{
          paddingLeft: "20px",
          backgroundColor: "rgb(5, 15, 77)",
          color: "white",
          height: "32px",
        }}
      >
        <Link
          to={`${basePath}${cleanedPath}`}
          style={{
            color: "white",
            textDecoration: "none",
            display: "block",
            width: "100%",
          }}
          onClick={() => {
            if (screenWidth < 768) {
              setIsOpen(false); // Close sidebar on mobile after clicking a link
            }
          }}
        >
          {items[index].replace("/", "").replace(/_/g, " ")}
        </Link>
      </MenuItem>
    ));
  };

  const renderDynamicSubMenus = (routes) => {
    return Object?.keys(routes).map((key) => (
      <SubMenu
        key={key}
        label={key.toUpperCase()}
        style={{
          paddingLeft: "5px",
          backgroundColor: "rgb(5, 15, 77)",
          color: "white",
          height: "39px",
        }}
        icon={<BiCategory style={{ fontSize: "20px" }} />}
      >
        {renderMenuItems(routes[key], "")}
      </SubMenu>
    ));
  };

  // Desktop sidebar
  const DesktopSidebar = () => (
    <aside
      className="sidenav"
      style={{
        textAlign: "left",
        paddingLeft: "0px",
        marginTop: "60px",
        position: "fixed",
        zIndex: 100,
        height: "calc(100vh - 60px)",
        overflowY: "auto",
      }}
    >
      <div className="navbar-vertical-container">
        <div className="navbar-vertical-footer-offset pb-0">
          <div className="">
            <ul className="navbar-nav navbar-nav-lg nav-tabs pb-10">
              <li className="navbar-vertical-aside-has-menu">
                <Sidebar className="bg-info example" collapsed={sidebarCollapsed}>
                  <Menu style={{ width: "100%" }}>
                    <MenuItem
                      component={<Link to="/home" />}
                      icon={
                        <i
                          className="fa fa-home"
                          style={{ color: "white", fontSize: "20px" }}
                          aria-hidden="true"
                        ></i>
                      }
                      style={{
                        paddingLeft: "7px",
                        backgroundColor: "rgb(5, 15, 77)",
                        color: "white",
                      }}
                    >
                      {!sidebarCollapsed && "Dashboard"}
                    </MenuItem>
                    {renderDynamicSubMenus(data)}
                  </Menu>
                </Sidebar>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </aside>
  );

  // Mobile sidebar
  const MobileSidebar = () => (
    <>
      {/* Mobile toggle button */}
      <button
        className="mobile-sidebar-toggle"
        onClick={toggleSidebar}
        style={{
          position: "fixed",
          left: "220px",
          top: "30px",
          zIndex: 101,
          background: "rgb(5, 15, 77)",
          color: "white",
          border: "none",
          padding: "5px 10px",
          borderRadius: "5px",
        }}
      >
        {isOpen ? "✕" : "☰"}
      </button>

      {/* Mobile sidebar */}
      {isOpen && (
        <aside
          className="sidenav-mobile"
          style={{
            textAlign: "left",
            paddingLeft: "0px",
            marginTop: "60px",
            position: "fixed",
            zIndex: 100,
            height: "calc(100vh - 60px)",
            overflowY: "auto",
            width: "250px",
            backgroundColor: "rgb(5, 15, 77)",
            transition: "all 0.3s ease",
          }}
        >
          <div className="navbar-vertical-container">
            <div className="navbar-vertical-footer-offset pb-0">
              <div className="">
                <ul
                  style={{ overflow: "auto", height: "100%" }}
                  className="navbar-nav navbar-nav-lg nav-tabs pb-10"
                >
                  <li className="navbar-vertical-aside-has-menu">
                    <Sidebar className="bg-info example">
                      <Menu style={{ width: "100%" }}>
                        <MenuItem
                          component={<Link to="/home" />}
                          icon={
                            <i
                              className="fa fa-home"
                              style={{ color: "white", fontSize: "20px" }}
                              aria-hidden="true"
                            ></i>
                          }
                          style={{
                            paddingLeft: "7px",
                            backgroundColor: "rgb(5, 15, 77)",
                            color: "white",
                          }}
                          onClick={toggleSidebar}
                        >
                          Dashboard
                        </MenuItem>
                        {renderDynamicSubMenus(data)}
                      </Menu>
                    </Sidebar>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </aside>
      )}
    </>
  );

  return (
    <>
      {screenWidth >= 768 ? <DesktopSidebar /> : <MobileSidebar />}
    </>
  );
};

export default Sidebarr;

