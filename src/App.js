import logo from "./logo.svg";
import "./App.css";
import Allproducts from "./Components/page/Allproducts";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";
import Home from "./Components/Home";
import Panding from "./Components/page/Panding";
import Confrimproducts from "./Components/page/Confrimproducts";
import Products_list from "./Components/page/Products_list";
import Addnewproducts from "./Components/page/Addnewproducts";
import Orderdetails from "./Components/page/Orderdetails";
import { useEffect, useState } from "react";
import Sidebar from "./Components/Sidebar";
import Header from "./Components/Header";
import Bannerlist from "./Components/page/Bannerlist";
import Editbanner from "./Components/page/Editbanner";
import Addbanner from "./Components/page/Addbanner";
import Notifications from "./Components/page/Notifications ";
import NotificationsEdit from "./Components/page/NotificationsEdit";
import Usermanagement from "./Components/page/Usermanagement";
import UserOrderdetails from "./Components/page/UserOrderdetails";
import Paymentmanagement from "./Components/page/Paymentmanagement";
import Vendor_manage from "./Components/page/Vendor_manage";
import Subscription from "./Components/page/Subscription";
import Profile from "./Components/page/Profile";
import Login from "./Components/Login";
import Packaging from "./Components/page/Packaging";
import Screen from "./Components/Screen";
import Overviewsale from "./Components/page/Overviewsale";
import Deliverdproducs from "./Components/page/Deliverdproducs";
import Outfordelivery from "./Components/page/Outfordelivery";
import Canceledproducts from "./Components/page/Canceledproducts";
import Returnedproducts from "./Components/page/Returnedproducts";
import Failedtodelivery from "./Components/page/Failedtodelivery";
import Sallerdetails from "./Components/page/Sallerdetails";
import Sallerorder from "./Components/page/Sallerorder";
import Sallerproducts from "./Components/page/Sallerproducts";
import Sallersatting from "./Components/page/Sallersatting";
import Sallertransacations from "./Components/page/Sallertransacations";
import Sallerreview from "./Components/page/Sallerreview";
import Sallerorderdetails from "./Components/page/Sallerorderdetails";
import Productsmange from "./Components/page/Productsmange";
import Editproducts from "./Components/page/Editproducts";
import Addsubscription from "./Components/page/Addsubscription";
import Massage from "./Components/page/Massage";
import Cetagory from "./Components/page/Cetagory";
import EditCetagory from "./Components/page/EditCetagory";
import Subcetagory from "./Components/page/Subcetagory";
import Editsubcetagory from "./Components/page/Editsubcetagory";
import Subsubcategory from "./Components/page/Subsubcategory";
import Edit_subsubcetagory from "./Components/page/Edit_subsubcetagory";
// import Userdetails from "./Components/page/Userdetails";
import User_reaview from "./Components/page/User_reaview";
import Sallereditproducts from "./Components/page/Sallereditproducts";
import Newhello from "./Components/Newhello";
import Products_details from "./Components/page/Products_details";
import Products_edit from "./Components/page/Products_edit";
import Subscriberlist from "./Components/page/Subscriberlist";
import Refundpanding from "./Components/page/Refundpanding";
import Refundapproved from "./Components/page/Refundapproved";
import Refundrefunded from "./Components/page/Refundrefunded";
import Refundreject from "./Components/page/Refundreject";
import Refundstatus from "./Components/page/Refundstatus";
import { Category } from "@syncfusion/ej2-react-charts";
import Delivered from "./Components/page/Delivered";
import Canceled from "./Components/page/Canceled";
import Returned from "./Components/page/Returned";
import Coupan from "./Components/page/Coupan";
import Coupanupdate from "./Components/page/Coupanupdate";
import Chatwithadmin from "./Components/page/Chatwithadmin";
import Withdrow from "./Components/page/Withdrow";
import Userdetails from "./Components/page/Userdetails";
import Customerreview from "./Components/page/Customerreview";
import Wallet from "./Components/page/Wallet";
import Walletbonussetup from "./Components/page/Walletbonussetup";
import Walletbonusedit from "./Components/page/Walletbonusedit";
import Loyaltyreport from "./Components/page/Loyaltyreport";
import Addnewseller from "./Components/page/Addnewseller";
import Sellerlist from "./Components/page/Sellerlist";
import Sellerdetails from "./Components/page/Sellerdetails";
import Withdrawview from "./Components/page/Withdrawview";
import Withdrawmethod from "./Components/page/Withdrawmethod";
import Withdrawmethodadd from "./Components/page/Withdrawmethodadd";
import Addnewdeliveryman from "./Components/page/Addnewdeliveryman";
import Deliverymanlist from "./Components/page/Deliverymanlist";
import Earningstatement from "./Components/page/Earningstatement";
import Cashcollected from "./Components/page/Cashcollected";
import Updatedeliveryman from "./Components/page/Updatedeliveryman";
import Rating from "./Components/page/Rating";
import Emergencycontact from "./Components/page/Emergencycontact";
import Customermessage from "./Components/page/Customermessage";
import Customermessageview from "./Components/page/Customermessageview";
import Addnewbrands from "./Components/page/Addnewbrands";
import Brandlist from "./Components/page/Brandlist";
import Updatebrand from "./Components/page/Updatebrand";
import Productattribute from "./Components/page/Productattribute";
import Updateattribute from "./Components/page/Updateattribute";
import Newproductsrequest from "./Components/page/Newproductsrequest";
import Productupdaterequest from "./Components/page/Productupdaterequest";
import Vendorapprovedproductlist from "./Components/page/Vendorapprovedproductlist";
import Vendordeniedproductlist from "./Components/page/Vendordeniedproductlist";
import Protect from "./Components/page/Protect";
import Deliverycharge from "./Components/page/Deliverycharge";
import Aboutus from "./Components/page/Aboutus";
import Termcondition from "./Components/page/Termcondition";
import Privacypolicy from "./Components/page/Privacypolicy";
import Faq from "./Components/page/Faq";
import Contactus from "./Components/page/Contactus";
import Vendorchat from "./Components/page/Vendorchat";
import Test from "./Components/page/Test";
import Maincetagory from "./Components/page/Maincetagory";
import EditMaincategory from "./Components/page/EditMaincategory";
import Error from "./Components/Error";
import Addnewsize from "./Components/page/Addnewsize";
import Addnewcolor from "./Components/page/Addnewcolor";

import Addnewproducttype from "./Components/page/Addnewproducttype";
import Dealsoftheday from "./Components/page/Dealsoftheday";
import Returnpolicy from "./Components/page/Returnpolicy";
import Cancellaionpolicy from "./Components/page/Cancellaionpolicy";
import Refundpolicy from "./Components/page/Refundpolicy";
import Addadvertisment from "./Components/page/Addadvertisment";
import Alltransication from "./Components/page/Alltransication";
import Withdrawviewdetails from "./Components/page/Withdrawviewdetails";
import Suggestion from "./Components/page/Suggestion";
import Deliverywithdraw from "./Components/page/Deliverywithdraw";
import Deliverywithdrawreview from "./Components/page/Deliverywithdrawreview";
import Sidebarr from "./Components/Sidebar";
import Supportprority from "./Components/page/Supportprority";
import Supportdepartment from "./Components/page/Supportdepartment";
import Ticketsupport from "./Components/page/Ticketssupport";
import Employee from "./Components/page/Employee";
import Role from "./Components/page/Role";
import Employeedetails from "./Components/page/Employeedetails";
import Userlist from "./Components/page/Userlist";
import Userdetails1 from "./Components/page/Userdetails1";
import Alltransactiondetails from "./Components/page/Alltransactiondetails";
import Addemployee from "./Components/page/Addemployee";
import Rolelist from "./Components/page/Rolelist";
import Addrole from "./Components/page/Addrole";
import Useredit from "./Components/page/Useredit";
import Teamlist from "./Components/page/Teamlist";
import Teamedit from "./Components/page/Teamedit";
import Departmentlist from "./Components/page/Departmentlist";
import Departmentedit from "./Components/page/Departmentedit";
import Departmentadd from "./Components/page/Departmentadd";
import Addteam from "./Components/page/Addteam";
import Teamdetails from "./Components/page/Teamdetails";
import Addbannerslide from "./Components/page/Addbannerslide";
import test from "./Components/test";
import Roleedit from "./Components/page/Roleedit";
import Employeeedit from "./Components/page/Employeeedit";
import Singlebanner from "./Components/page/Singlebanner";
import Editsinglebanner from "./Components/page/Editsinglebanner";
import Roledetails from "./Components/page/Roledetails";
import Tasklist from "./Components/page/Tasklist";
import Addtask from "./Components/page/Addtask";
import Edittask from "./Components/page/Edittask";
import Ticketedit from "./Components/page/Ticketedit";
import Employeeticketlist from "./Components/page/Employeeticketlist";
import Employeeticketadd from "./Components/page/Employeeticketadd";
import EmployeeTickechat from "./Components/page/EmployeeTicketchat";
import Company from "./Components/page/Company";
import Companyadd from "./Components/page/Companyadd";
import Addsinglebanner from "./Components/page/Addsinglebanner";
import Transectionpercentage from "./Components/page/Transectionpercentage";
import Rewardpoint from "./Components/page/Rewardpoint";
import Redeempoint from "./Components/page/Redeempoint";
import Updaterewardpoint from "./Components/page/Updaterewardpoint";
import Ticketsupportadd from "./Components/page/Ticketsupportadd";
import ReedeemEdit from "./Components/page/ReedeemEdit";
import BeneficiaryList from "./Components/page/BeneficiaryList";
function App() {
  useEffect(() => {
    // Generate 8-digit random number
    const randomNumber = Math.floor(Math.random() * 90000000) + 10000000;

    // Generate 2 random alphabets
    const randomAlphabets =
      String.fromCharCode(65 + Math.floor(Math.random() * 26)) +
      String.fromCharCode(65 + Math.floor(Math.random() * 26));

    // Combine the random number and alphabets
    const result = randomNumber.toString() + randomAlphabets;

    // Set the result in the state
    // setRandomResult(result);
  }, []);

  const location = useLocation();

  return (
    <div>
      {location.pathname !== "/" && <Header />}
      {location.pathname !== "/" && <Sidebarr />}
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Protect ComponentName={Home} />}></Route>
        <Route
          path="/profile"
          element={<Protect ComponentName={Profile} />}></Route>
        <Route
          path="/allorder"
          element={<Protect ComponentName={Allproducts} />}></Route>
        {/* <Route
          path="/test"
          element={<Protect ComponentName={test} />}></Route> */}
        <Route
          path="/panding"
          element={<Protect ComponentName={Panding} />}></Route>
        <Route
          path="/confrimproducts"
          element={<Protect ComponentName={Confrimproducts} />}></Route>
        <Route
          path="/packaging"
          element={<Protect ComponentName={Packaging} />}></Route>
        <Route
          path="/delivered"
          element={<Protect ComponentName={Delivered} />}></Route>

        <Route
          path="/canceled"
          element={<Protect ComponentName={Canceled} />}></Route>

        <Route
          path="/returned"
          element={<Protect ComponentName={Returned} />}></Route>

        <Route
          path="/coupan"
          element={<Protect ComponentName={Coupan} />}></Route>

        <Route
          path="/coupanupdate"
          element={<Protect ComponentName={Coupanupdate} />}></Route>

        <Route
          path="/message"
          element={<Protect ComponentName={Massage} />}></Route>

        <Route
          path="/chatwithadmin"
          element={<Protect ComponentName={Chatwithadmin} />}></Route>

        <Route
          path="/withdrow"
          element={<Protect ComponentName={Withdrow} />}></Route>
        <Route
          path="/userlist"
          element={<Protect ComponentName={Userlist} />}></Route>

        <Route
          path="/useredit"
          element={<Protect ComponentName={Useredit} />}></Route>

        <Route
          path="/userdetails1"
          element={<Protect ComponentName={Userdetails1} />}></Route>

        <Route
          path="/customerreview"
          element={<Protect ComponentName={Customerreview} />}></Route>

  <Route
          path="/employeeticketlist"
          element={<Protect ComponentName={Employeeticketlist} />}></Route>

            <Route
          path="/employeeticketadd"
          element={<Protect ComponentName={Employeeticketadd} />}></Route>

            <Route
          path="/employeeTickechat"
          element={<Protect ComponentName={EmployeeTickechat} />}></Route>

        <Route
          path="/EmployeeList"
          element={<Protect ComponentName={Employee} />}></Route>

<Route
          path="/BeneficiaryList"
          element={<Protect ComponentName={BeneficiaryList} />}></Route>



        <Route
          path="/AddNewEmploye"
          element={<Protect ComponentName={Addemployee} />}></Route>

        <Route
          path="/employeedetails"
          element={<Protect ComponentName={Employeedetails} />}></Route>

        <Route
          path="/employeeedit"
          element={<Protect ComponentName={Employeeedit} />}></Route>

        <Route
          path="/rolelist"
          element={<Protect ComponentName={Rolelist} />}></Route>


        <Route
          path="/addrole"
          element={<Protect ComponentName={Addrole} />}></Route>

        <Route
          path="/roleedit"
          element={<Protect ComponentName={Roleedit} />}></Route>

        <Route
          path="/roledetails"
          element={<Protect ComponentName={Roledetails} />}></Route>

        <Route
          path="/teamlist"
          element={<Protect ComponentName={Teamlist} />}></Route>
        <Route
          path="/teamedit"
          element={<Protect ComponentName={Teamedit} />}></Route>

    <Route
          path="/editReedeem"
          element={<Protect ComponentName={ReedeemEdit} />}></Route>

        <Route
          path="/teamdetails"
          element={<Protect ComponentName={Teamdetails} />}></Route>

        <Route
          path="/addteam"
          element={<Protect ComponentName={Addteam} />}></Route>

  <Route
          path="/tasklist"
          element={<Protect ComponentName={Tasklist} />}></Route>
 <Route
          path="/Addtask"
          element={<Protect ComponentName={Addtask} />}></Route>

           <Route
          path="/edittask"
          element={<Protect ComponentName={Edittask} />}></Route>

          
         

        <Route
          path="/departmentlist"
          element={<Protect ComponentName={Departmentlist} />}></Route>

        <Route
          path="/AddDepartment"
          element={<Protect ComponentName={Departmentadd} />}></Route>

        <Route
          path="/departmentedit"
          element={<Protect ComponentName={Departmentedit} />}></Route>

        <Route
          path="/Alltransactiondetails"
          element={<Protect ComponentName={Alltransactiondetails} />}></Route>

        <Route path="/role" element={<Protect ComponentName={Role} />}></Route>

        <Route
          path="/SupportPriority"
          element={<Protect ComponentName={Supportprority} />}></Route>

        <Route
          path="/SupportCategory"
          element={<Protect ComponentName={Supportdepartment} />}></Route>

        <Route
          path="/ticketsupport"
          element={<Protect ComponentName={Ticketsupport} />}></Route>
        <Route
          path="/Ticketsupportadd"
          element={<Protect ComponentName={Ticketsupportadd} />}></Route>

           <Route
          path="/ticketedit"
          element={<Protect ComponentName={Ticketedit} />}></Route>

        <Route
          path="/wallet"
          element={<Protect ComponentName={Wallet} />}></Route>
        <Route
          path="/walletbonussetup"
          element={<Protect ComponentName={Walletbonussetup} />}></Route>
        <Route
          path="/walletbonusedit"
          element={<Protect ComponentName={Walletbonusedit} />}></Route>
        <Route
          path="/loyaltyreport"
          element={<Protect ComponentName={Loyaltyreport} />}></Route>
        <Route
          path="/addnewseller"
          element={<Protect ComponentName={Addnewseller} />}></Route>
        <Route
          path="/sellerlist"
          element={<Protect ComponentName={Sellerlist} />}></Route>
        <Route
          path="/sellerdetails"
          element={<Protect ComponentName={Sallerdetails} />}></Route>
        <Route
          path="/withdrawview"
          element={<Protect ComponentName={Withdrawview} />}></Route>
        <Route
          path="/withdrawmethod"
          element={<Protect ComponentName={Withdrawmethod} />}></Route>
        <Route
          path="/withdrawmethodadd"
          element={<Protect ComponentName={Withdrawmethodadd} />}></Route>
        <Route
          path="/addnewdeliveryman"
          element={<Protect ComponentName={Addnewdeliveryman} />}></Route>
        <Route
          path="/deliverymanlist"
          element={<Protect ComponentName={Deliverymanlist} />}></Route>
        <Route
          path="/earningstatement"
          element={<Protect ComponentName={Earningstatement} />}></Route>
        <Route
          path="/cashcollected"
          element={<Protect ComponentName={Cashcollected} />}></Route>
        <Route
          path="/updatedeliveryman"
          element={<Protect ComponentName={Updatedeliveryman} />}></Route>
        <Route
          path="/rating"
          element={<Protect ComponentName={Rating} />}></Route>
        <Route
          path="/emergencycontact"
          element={<Protect ComponentName={Emergencycontact} />}></Route>
        <Route
          path="/customermessage"
          element={<Protect ComponentName={Customermessage} />}></Route>
        <Route
          path="/customermessageview"
          element={<Protect ComponentName={Customermessageview} />}></Route>
        <Route
          path="/addnewbrands"
          element={<Protect ComponentName={Addnewbrands} />}></Route>
        <Route
          path="/brandlist"
          element={<Protect ComponentName={Brandlist} />}></Route>
        <Route
          path="/updatebrand"
          element={<Protect ComponentName={Updatebrand} />}></Route>
        <Route
          path="/productattribute"
          element={<Protect ComponentName={Productattribute} />}></Route>

        <Route
          path="/updateattribute"
          element={<Protect ComponentName={Updateattribute} />}></Route>
        <Route
          path="/newproductsrequest"
          element={<Protect ComponentName={Newproductsrequest} />}></Route>

        <Route
          path="/productupdaterequest"
          element={<Protect ComponentName={Productupdaterequest} />}></Route>

        <Route
          path="/vendorapprovedproductlist"
          element={
            <Protect ComponentName={Vendorapprovedproductlist} />
          }></Route>

        <Route
          path="/vendordeniedproductlist"
          element={<Protect ComponentName={Vendordeniedproductlist} />}></Route>

        <Route
          path="/outfordelivery"
          element={<Protect ComponentName={Outfordelivery} />}></Route>

        <Route
          path="/canceledproducts"
          element={<Protect ComponentName={Canceledproducts} />}></Route>

        <Route
          path="/returnedproducts"
          element={<Protect ComponentName={Returnedproducts} />}></Route>

        <Route
          path="/failedtodelivery"
          element={<Protect ComponentName={Failedtodelivery} />}></Route>

        <Route
          path="/sallerdetails"
          element={<Protect ComponentName={Sallerdetails} />}></Route>

        <Route
          path="/sallerorder"
          element={<Protect ComponentName={Sallerorder} />}></Route>

        <Route
          path="/sallerproducts"
          element={<Protect ComponentName={Sallerproducts} />}></Route>

        <Route
          path="/dealsoftheday"
          element={<Protect ComponentName={Dealsoftheday} />}></Route>
        <Route
          path="/sallersatting"
          element={<Protect ComponentName={Sallersatting} />}></Route>

        <Route
          path="/sallertransacation"
          element={<Protect ComponentName={Sallertransacations} />}></Route>

        <Route
          path="/sallerreview"
          element={<Protect ComponentName={Sallerreview} />}></Route>

        <Route
          path="/sallerorderdetils"
          element={<Protect ComponentName={Sallerorderdetails} />}></Route>

        <Route
          path="/salleproductsedit"
          element={<Protect ComponentName={Sallereditproducts} />}></Route>

        <Route
          path="/devivardproducts"
          element={<Protect ComponentName={Deliverdproducs} />}></Route>

        <Route
          path="/products_list"
          element={<Protect ComponentName={Products_list} />}></Route>

        <Route
          path="/addnewproducts"
          element={<Protect ComponentName={Addnewproducts} />}></Route>

        <Route
          path="/orderdetails"
          element={<Protect ComponentName={Orderdetails} />}></Route>

        <Route
          path="/add_banner"
          element={<Protect ComponentName={Addbanner} />}></Route>

        <Route
          path="/BannersList"
          element={<Protect ComponentName={Bannerlist} />}></Route>

        <Route
          path="/singlebanner"
          element={<Protect ComponentName={Singlebanner} />}></Route>

        <Route
          path="/addsinglebanner"
          element={<Protect ComponentName={Addsinglebanner} />}></Route>

        <Route
          path="/editsinglebanner"
          element={<Protect ComponentName={Editsinglebanner} />}></Route>


        <Route
          path="/editbannerlist"
          element={<Protect ComponentName={Editbanner} />}></Route>

        {/* <Route
          path="/bannerslidelist"
          element={<Protect ComponentName={Bannerslidelist} />}></Route> */}

        <Route
          path="/addbannerslide"
          element={<Protect ComponentName={Addbannerslide} />}></Route>

        <Route
          path="/sendnotification"
          element={<Protect ComponentName={Notifications} />}></Route>

        <Route
          path="/editnotification"
          element={<Protect ComponentName={NotificationsEdit} />}></Route>

        <Route
          path="/userlist"
          element={<Protect ComponentName={Usermanagement} />}></Route>
        <Route
          path="/TransactionPercentage"
          element={<Protect ComponentName={Transectionpercentage} />}></Route>
        <Route
          path="/RewardPoint"
          element={<Protect ComponentName={Rewardpoint} />}></Route>
        <Route
          path="/Updaterewardpoint"
          element={<Protect ComponentName={Updaterewardpoint} />}></Route>
        <Route
          path="/RedeemPoint"
          element={<Protect ComponentName={Redeempoint} />}></Route>

            <Route
          path="/CompanyInfo"
          element={<Protect ComponentName={Company} />}></Route>

              <Route
          path="/companyadd"
          element={<Protect ComponentName={Companyadd} />}></Route>

        <Route
          path="/userreaview"
          element={<Protect ComponentName={User_reaview} />}></Route>

        <Route
          path="/userorderlist"
          element={<Protect ComponentName={UserOrderdetails} />}></Route>

        <Route
          path="/paymentmanage"
          element={<Protect ComponentName={Paymentmanagement} />}></Route>

        <Route
          path="/vendormanage"
          element={<Protect ComponentName={Vendor_manage} />}></Route>

        <Route
          path="/subscription"
          element={<Protect ComponentName={Subscription} />}></Route>

        <Route
          path="/overviewsale"
          element={<Protect ComponentName={Overviewsale} />}></Route>

        <Route
          path="/allproductsmanage"
          element={<Protect ComponentName={Productsmange} />}></Route>

        <Route
          path="/productsdetails"
          element={<Protect ComponentName={Products_details} />}></Route>

        <Route
          path="/productseditproducts"
          element={<Protect ComponentName={Products_edit} />}></Route>

        <Route
          path="/subscriberlist"
          element={<Protect ComponentName={Subscriberlist} />}></Route>
        <Route
          path="/addnewsize"
          element={<Protect ComponentName={Addnewsize} />}></Route>
        <Route
          path="/addnewcolor"
          element={<Protect ComponentName={Addnewcolor} />}></Route>

        <Route
          path="/editproducts"
          element={<Protect ComponentName={Editproducts} />}></Route>

        <Route
          path="/addsubscription"
          element={<Protect ComponentName={Addsubscription} />}></Route>

        <Route
          path="/massages"
          element={<Protect ComponentName={Massage} />}></Route>

        <Route
          path="/cetagory"
          element={<Protect ComponentName={Cetagory} />}></Route>

        <Route
          path="/editcetagory"
          element={<Protect ComponentName={EditCetagory} />}></Route>

        <Route
          path="/subcetagory"
          element={<Protect ComponentName={Subcetagory} />}></Route>

        <Route
          path="/editsubcetagory"
          element={<Protect ComponentName={Editsubcetagory} />}></Route>

        <Route
          path="/subsubcetagory"
          element={<Protect ComponentName={Subsubcategory} />}></Route>

        <Route
          path="/editsubsubcetagory"
          element={<Protect ComponentName={Edit_subsubcetagory} />}></Route>

        <Route
          path="/userdetails"
          element={<Protect ComponentName={Userdetails} />}></Route>

        <Route
          path="/refundpanding"
          element={<Protect ComponentName={Refundpanding} />}></Route>

        <Route
          path="/refundapproved"
          element={<Protect ComponentName={Refundapproved} />}></Route>

        <Route
          path="/refundrefunded"
          element={<Protect ComponentName={Refundrefunded} />}></Route>

        <Route
          path="/refundreject"
          element={<Protect ComponentName={Refundreject} />}></Route>

        <Route
          path="/refundstatus"
          element={<Protect ComponentName={Refundstatus} />}></Route>

        <Route
          path="/hello"
          element={<Protect ComponentName={Screen} />}></Route>

        <Route
          path="/newhello"
          element={<Protect ComponentName={Newhello} />}></Route>

        <Route
          path="/deliverycharge"
          element={<Protect ComponentName={Deliverycharge} />}></Route>
        <Route
          path="/aboutus"
          element={<Protect ComponentName={Aboutus} />}></Route>

        <Route
          path="/Term&Condition"
          element={<Protect ComponentName={Termcondition} />}></Route>
        <Route
          path="/aboutus"
          element={<Protect ComponentName={Aboutus} />}></Route>

        <Route
          path="/Term&Condition"
          element={<Protect ComponentName={Termcondition} />}></Route>
        <Route
          path="/Privacy&Policy"
          element={<Protect ComponentName={Privacypolicy} />}></Route>

        <Route
          path="/returnpolicy"
          element={<Protect ComponentName={Returnpolicy} />}></Route>

        <Route
          path="/deliverywithdraw"
          element={<Protect ComponentName={Deliverywithdraw} />}></Route>

        <Route
          path="/deliverywithdrawreview"
          element={<Protect ComponentName={Deliverywithdrawreview} />}></Route>
        <Route
          path="/suggestion"
          element={<Protect ComponentName={Suggestion} />}></Route>

      
        <Route
          path="/AllTransaction"
          element={<Protect ComponentName={Alltransication} />}></Route>
  

        <Route
          path="/withdrawviewdetails"
          element={<Protect ComponentName={Withdrawviewdetails} />}></Route>

        <Route
          path="/addadvertisment"
          element={<Protect ComponentName={Addadvertisment} />}></Route>

        <Route
          path="/cancellaionpolicy"
          element={<Protect ComponentName={Cancellaionpolicy} />}></Route>

        <Route
          path="/refundpolicy"
          element={<Protect ComponentName={Refundpolicy} />}></Route>

        <Route path="/faq" element={<Protect ComponentName={Faq} />}></Route>

        <Route
          path="/contactus"
          element={<Protect ComponentName={Contactus} />}></Route>

        <Route
          path="/vendorchat"
          element={<Protect ComponentName={Vendorchat} />}></Route>
        <Route
          path="/maincetagory"
          element={<Protect ComponentName={Maincetagory} />}></Route>

        <Route
          path="/editMaincategory"
          element={<Protect ComponentName={EditMaincategory} />}></Route>

        <Route
          path="/addnewproducttype"
          element={<Protect ComponentName={Addnewproducttype} />}></Route>
        <Route path="/test" element={<Protect ComponentName={Test} />}></Route>

        <Route path="*" element={<Error />}></Route>
      </Routes>
      {location.pathname !== "/"}
    </div>
  );
}

export default App;
