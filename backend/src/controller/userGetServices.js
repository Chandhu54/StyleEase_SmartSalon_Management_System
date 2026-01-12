import { Router } from "express";
import Style from "../model/serviceModel.js";
import Owner from "../model/ownerModel.js";
import { send } from "../helper/responseHelper.js";
import { RESPONSE } from "../config/global.js";

const router = Router();

/*
  GET ALL AVAILABLE SALON SERVICES
  URL: /api/user/allservices
*/
router.get("/allservices", async (req, res) => {
  try {
    // Fetch only available services
    const services = await Style.find({ available: true }).lean();

    // Attach salon details to each service
    for (let service of services) {
      const owner = await Owner.findById(service.owner).lean();

      service.salonName = owner?.username || "Unknown Salon";
      service.salonId = owner?._id || null;
    }

    return send(res, RESPONSE.SUCCESS, { services });
  } catch (error) {
    console.log("Get Services Error:", error);
    return send(res, RESPONSE.UNKNOWN_ERROR);
  }
});

export default router;
