// backend/router.js
import { Router } from "express";

import adminApproveRejectSalon from "./src/controller/adminApproveRejectSalon.js";
import adminController from "./src/controller/adminController.js";
import adminDashboardStats from "./src/controller/adminDashboardController.js";
import adminGetAllSalons from "./src/controller/adminGetAllSalons.js"
import adminProfileController from "./src/controller/adminProfileController.js"
import adminServiceController from "./src/controller/adminServiceController.js";
import adminReset from "./src/middleware/resetpassword.js";

// import bookingController from "./src/controller/bookingController.js";
import contactRoutes from "./src/controller/contactController.js";
// import feedbackController from "./src/model/feedbackController.js";
// import resetPassword from "./src/middleware/resetpassword.js";

import salonAddService from "./src/controller/salonAddService.js";
import salonAuthRegister from "./src/controller/salonAuthRegister.js";
import salonDashboardStats from "./src/controller/salonDashboardStats.js";
import salonDeleteService from "./src/controller/salonDeleteService.js";
import salonEditService from "./src/controller/salonEditService.js";
import salonGetService from "./src/controller/salonGetService.js";
import salonLoginController from "./src/controller/salonLoginController.js";
import salonProfileController from "./src/controller/salonProfileController.js";
import salonProfileImageController from "./src/controller/salonProfileImageController.js";
import salonUpdateDetails from "./src/controller/salonUpdateDetails.js";
// import serviceController from "./src/controller/serviceController.js";
// import serviceStock from "./src/controller/serviceStock.js";
// import updateStatus from "./src/controller/updateStatus.js";

import userRegister from "./src/controller/userRegister.js";
import userLogin from "./src/controller/userLoginController.js";
import userProfile from "./src/controller/userProfileController.js";
import userSearchController from "./src/controller/userSearchController.js"
import userUpdateController from "./src/controller/userUpdateController.js";
import userGetCategoryService from "./src/controller/userGetCategoryService.js";
import userGetServices from "./src/controller/userGetServices.js";



const router = (app) => {
  // admin router
  app.use("/api/admin", adminApproveRejectSalon); // Approve/Reject logic
  app.use("/api/admin", adminController);
  app.use("/api/admin", adminDashboardStats);
  app.use("/api/admin", adminGetAllSalons);
  app.use("/api/admin", adminProfileController);
  app.use("/api/admin", adminServiceController);
  app.use("/api/admin", adminReset);

  // owner router
  app.use("/api/owner", salonAddService);
  app.use("/api/owner", salonAuthRegister);
  app.use("/api/owner", salonDashboardStats);
  app.use("/api/owner", salonDeleteService);
  app.use("/api/owner", salonEditService);
  app.use("/api/owner", salonGetService);
  app.use("/api/owner", salonLoginController);
  app.use("/api/owner", salonProfileController);
  app.use("/api/owner", salonUpdateDetails);
  app.use("/api/owner", salonProfileImageController);

  app.use("/api/contact", contactRoutes);

  // user router
  app.use("/api/user", userRegister);
  app.use("/api/user", userLogin);
  app.use("/api/user", userProfile);
  app.use("/api/user", userSearchController);
  app.use("/api/user", userUpdateController);
  app.use("/api/user", userGetServices);
  app.use("/api/user", userGetCategoryService);
};

export default router;
