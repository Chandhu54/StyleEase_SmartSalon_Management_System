import { Router } from "express";
import Service from "../model/serviceModel.js";
import stylesUpload from "../middleware/stylesUpload.js";
import { send, setErrmsg } from "../helper/responseHelper.js";
import { RESPONSE } from "../config/global.js";

const router = Router();

/* ---------------------------------------------------
   ⭐ GET ALL SERVICES (OWNER)
--------------------------------------------------- */
router.get("/services", async (req, res) => {
  try {
    const { ownerId } = req.query;

    if (!ownerId) {
      return send(
        res,
        setErrmsg(RESPONSE.INVALID, "Owner ID is required")
      );
    }

    const services = await Service.find({ owner: ownerId });

    return send(res, RESPONSE.SUCCESS, { services });
  } catch (err) {
    console.log("Get Services Error:", err);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server error"));
  }
});

/* ---------------------------------------------------
   ⭐ GET SINGLE SERVICE (Edit Page)
--------------------------------------------------- */
router.get("/service/:id", async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);

    if (!service) {
      return send(res, setErrmsg(RESPONSE.NOT_FOUND, "Service not found"));
    }

    return send(res, RESPONSE.SUCCESS, { service });
  } catch (err) {
    console.log("Get Service Error:", err);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server error"));
  }
});

/* ---------------------------------------------------
   ⭐ UPDATE SERVICE (with or without image)
--------------------------------------------------- */
router.put(
  "/update-service/:id",
  stylesUpload.single("serviceImage"),
  async (req, res) => {
    try {
      const {
        serviceName,
        serviceDescription,
        serviceCategory,
        price,
        rating,
        popularity,
      } = req.body;

      const updateData = {
        serviceName,
        serviceDescription,
        serviceCategory,
        price,
        rating,
        popularity,
      };

      if (req.file) {
        updateData.image = req.file.filename;
      }

      const service = await Service.findByIdAndUpdate(
        req.params.id,
        updateData,
        { new: true }
      );

      if (!service) {
        return send(res, setErrmsg(RESPONSE.NOT_FOUND, "Service not found"));
      }

      return send(res, RESPONSE.SUCCESS, {
        message: "Service updated successfully",
        service,
      });
    } catch (err) {
      console.log("Update Service Error:", err);
      return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server error"));
    }
  }
);

export default router;
