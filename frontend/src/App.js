// import logo from "./logo.svg";
import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import AdminBookingtable from "./component/Admin/AdminBookingtable";
import AdminFeedback from "./component/Admin/AdminClientReviews";
import AdminComplaint from "./component/Admin/AdminComplaint";
import AdminDashboard from "./component/Admin/AdminDashboard";
// import AdminHeader from "./component/Admin/AdminHeader";
import AdminNotification from "./component/Admin/AdminNotification";
import AdminProfile from "./component/Admin/AdminProfile";
import AdminSidebar from "./component/Admin/AdminSidebar";

// import Banner from "./component/Banner/Banner";

// import Login from "./component/Login/Login";
import AdminLogin from "./component/Login/AdminLogin";
import Ownerlogin from "./component/Login/Ownerlogin";
import Userlogin from "./component/Login/Userlogin";
import OwnerRegistration from "./component/Login/OwnerRegistration";
import UserRegistration from "./component/Login/UserRegistration";
import Restpassword from "./component/Login/ResetPassword";

import AddSalonService from "./component/Owner/AddSalonService";
import Dashbord from "./component/Owner/Dashbord";
// import DeleteConfirm from "./component/Owner/DeleteConfirm";
import OwnerDashbord from "./component/Owner/OwnerDashbord";
import OwnerEditService from "./component/Owner/OwnerEditService";
import OwnerFeedback from "./component/Owner/OwnerFeedback";
import OwnerProfile from "./component/Owner/OwnerProfile";
import OwnerAppointments from "./component/Owner/OwnerAppointments";
import OwnerView from "./component/Owner/OwnerView";

// import Usehome from "./component/User/SalonServices";
import UserCategoryFoods from "./component/User/UserCategoryServices";
// import Useraddcart from "./component/User/ServiceCart";
import OrderConfirmation from "./component/User/BookingConfirmation";
import Userdashboard from "./component/User/UserDashboard";
import UserAppointments from "./component/User/UserAppointments";
import UserFeedback from "./component/User/UserFeedback";
// import TrackOrder from "./component/User/TrackBooking";
// import TrackOrdersList from "./component/User/TrackBookingsList";
import UserProfile from "./component/User/UserProfile";
// import CheckoutAddress from "./component/User/CheckoutAddress";
// import UserCategory from "./component/User/ServiceCategories";

import Home from "./pages/Home";
// import SalonServices from "./component/User/SalonServices";
import AboutPage from "./pages/AboutPage/AboutPage";
import BookingPage from "./pages/BookingPage/BookingPage";
import CategoryPage from "./pages/CategoryPage/CategoryPage";

import Contactuspage from "./pages/Contactuspage/Contactuspage";
import Menupage from "./pages/Menupage/Menupage";
import Userhome from "./component/User/Userhome";

function App() {
  return (
    <div className="App">
      <ToastContainer position="top-right" autoClose={2000} />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />}></Route>
          {/* <Route path="/services" element={<SalonServices />} /> */}
          <Route
            path="/user/category/:categoryName"
            element={<CategoryPage />}
          />

          <Route path="/user/orders" element={<UserAppointments />} />
          <Route path="/about" element={<AboutPage />}></Route>
          <Route path="/contact" element={<Contactuspage />}></Route>
          <Route path="/menu" element={<Menupage />}></Route>
          {/* <Route path="/cart" element={<Cartpage />}></Route> */}
          <Route path="/login" element={<Home />}></Route>
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/complaint" element={<AdminComplaint />} />
          {/* <Route path="/admin/dashboard" element={<AdminDashboard />} /> */}
          <Route path="/admin/Analysis" element={<AdminDashboard />}></Route>
          <Route path="/owner/login" element={<Ownerlogin />}></Route>
          <Route path="/owner/register" element={<OwnerRegistration />}></Route>
          <Route path="/admin/adminAnslysis" element={<AdminSidebar />}></Route>
          <Route path="/admin/profile" element={<AdminProfile />}></Route>
          <Route
            path="/admin/notification"
            element={<AdminNotification />}
          ></Route>
          <Route path="/admin/orders" element={<AdminBookingtable />}></Route>
          <Route path="/admin/feedback" element={<AdminFeedback />}></Route>
          {/* After owner login */}
          <Route path="/owner/dashboard" element={<OwnerDashbord />}></Route>
          <Route path="/owner/dashboardAnaylis" element={<Dashbord />}></Route>
          <Route path="/owner/add" element={<AddSalonService />}></Route>
          <Route path="/owner/view" element={<OwnerView />}></Route>
          <Route path="/owner/orders" element={<OwnerAppointments />}></Route>
          <Route path="/owner/profile" element={<OwnerProfile />}></Route>
          <Route path="/owner/feedback" element={<OwnerFeedback />}></Route>
          <Route path="user/login" element={<Userlogin />}></Route>
          <Route path="/user/register" element={<UserRegistration />}></Route>
          <Route path="/resetpassword" element={<Restpassword />}></Route>

          <Route path="/user/dashboard" element={<Userdashboard />} />
          <Route path="/user/home" element={<Userhome />} />

          {/* After user login */}
          {/* <Route path="/user/dash" element={<Userdashboard />}></Route>
          <Route path="/owner/edit/:id" element={<OwnerEditItem />} />
          <Route path="/user/home" element={<Usehome />}></Route>
          <Route
            path="/user/category/:category"
            element={<UserCategoryFoods />}
          />
          <Route path="/user/addtocart" element={<Useraddcart />} />
          <Route
            path="/user/order-confirmation"
            element={<OrderConfirmation />}
          /> */}

          <Route path="/owner/feedback" element={<OwnerFeedback />} />
          <Route path="/admin/feedback" element={<AdminFeedback />} />
          <Route
            path="/owner/edit-service/:id"
            element={<OwnerEditService />}
          />
          {/* USER ROUTES */}
          <Route path="/user/book-appointment" element={<BookingPage />} />
          <Route path="/user/feedback" element={<UserFeedback />} />
          <Route path="/user/profile" element={<UserProfile />} />
          <Route
            path="/user/services/:category"
            element={<UserCategoryFoods />}
          />
          <Route
            path="/user/order-confirmation"
            element={<OrderConfirmation />}
          />

          {/* <Route path="/user/orders" element={<UserOrder />} />
          <Route path="/user/feedback" element={<UserFeedback />} />
          <Route path="/user/track-order/:orderId" element={<TrackOrder />} />
          <Route path="/user/track-order" element={<TrackOrdersList />} />
          <Route path="/user/checkout" element={<CheckoutAddress />} />
          <Route path="/user/category" element={<UserCategory />} /> */}
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
