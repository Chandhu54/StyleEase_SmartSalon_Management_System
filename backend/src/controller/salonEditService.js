import { Router } from "express";
import Service from "../model/serviceModel.js";
import stylesUpload from "../middleware/stylesUpload.js";
import { send, setErrmsg } from "../helper/responseHelper.js";
import { RESPONSE } from "../config/global.js";

const router = Router();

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
   ⭐ UPDATE SERVICE (WITH IMAGE PRESERVATION)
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

      // 🔹 Get existing service first
      const existingService = await Service.findById(req.params.id);

      if (!existingService) {
        return send(res, setErrmsg(RESPONSE.NOT_FOUND, "Service not found"));
      }

      // 🔹 Prepare update data
      const updateData = {
        serviceName,
        serviceDescription,
        serviceCategory,
        price,
        rating,
        popularity,
        image: existingService.image, // ✅ preserve old image
      };

      // 🔹 Replace image only if new file uploaded
      if (req.file) {
        updateData.image = req.file.filename;
      }

      const updatedService = await Service.findByIdAndUpdate(
        req.params.id,
        updateData,
        { new: true }
      );

      return send(res, RESPONSE.SUCCESS, {
        message: "Service updated successfully",
        service: updatedService,
      });
    } catch (err) {
      console.log("Update Service Error:", err);
      return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server error"));
    }
  }
);

export default router;
