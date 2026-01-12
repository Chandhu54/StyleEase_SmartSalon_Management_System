import { Router } from "express";
import Admin from "../model/adminModel.js";
import adminProfileUpload from "../middleware/adminProfileUpload.js";
import { send, setErrmsg } from "../helper/responseHelper.js";
import { RESPONSE } from "../config/global.js";

const router = Router();

/* GET ADMIN PROFILE */
router.get("/profile/:id", async (req, res) => {
  try {
    const admin = await Admin.findById(req.params.id).select("-password");

    if (!admin) {
      return send(res, setErrmsg(RESPONSE.NOT_FOUND, "Admin not found"));
    }

    return send(res, RESPONSE.SUCCESS, { admin });
  } catch (err) {
    console.log("PROFILE ERROR:", err);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server error"));
  }
});

/* UPDATE ADMIN PROFILE IMAGE */
router.put(
  "/update-image/:id",
  adminProfileUpload.single("profileImage"),
  async (req, res) => {
    try {
      if (!req.file) {
        return send(res, setErrmsg(RESPONSE.REQUIED, "Profile image"));
      }

      const admin = await Admin.findByIdAndUpdate(
        req.params.id,
        { profileImage: req.file.filename },
        { new: true }
      );

      if (!admin) {
        return send(res, setErrmsg(RESPONSE.NOT_FOUND, "Admin not found"));
      }

      return send(res, RESPONSE.SUCCESS, { admin });
    } catch (err) {
      console.log("IMAGE UPDATE ERROR:", err);
      return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server error"));
    }
  }
);

// UPDATE ADMIN BASIC DETAILS
router.put("/update-details/:id", async (req, res) => {
  try {
    const { firstname, lastname, contact } = req.body;

    const admin = await Admin.findByIdAndUpdate(
      req.params.id,
      { firstname, lastname, contact },
      { new: true }
    ).select("-password");

    if (!admin) {
      return send(res, setErrmsg(RESPONSE.NOT_FOUND, "Admin not found"));
    }

    return send(res, RESPONSE.SUCCESS, { admin });
  } catch (err) {
    console.log("DETAIL UPDATE ERROR:", err);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server error"));
  }
});


export default router;
