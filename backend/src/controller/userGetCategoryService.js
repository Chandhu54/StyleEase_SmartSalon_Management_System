import { Router } from "express";
import Service from "../model/serviceModel.js";
import Owner from "../model/ownerModel.js";
import { send } from "../helper/responseHelper.js";
import { RESPONSE } from "../config/global.js";

const router = Router();

/**
 * GET SERVICES BY CATEGORY
 * Example:
 * /api/user/services/category/Spa
 */
router.get("/services/category/:category", async (req, res) => {
  try {
    const services = await Service.find({
      categorySlug: req.params.category,
      available: true,
    }).lean();

    return send(res, RESPONSE.SUCCESS, { services });
  } catch (err) {
    return send(res, RESPONSE.UNKNOWN_ERROR);
  }
});


export default router;
