import { Router } from "express";
import Service from "../model/serviceModel.js";
import { send, setErrmsg } from "../helper/responseHelper.js";
import { RESPONSE } from "../config/global.js";

const router = Router();

// ⭐ DELETE SERVICE
router.delete("/service/:id", async (req, res) => {
  try {
    const deleted = await Service.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return send(res, setErrmsg(RESPONSE.NOT_FOUND, "Service not found"));
    }

    return send(res, RESPONSE.SUCCESS, {
      message: "Service deleted successfully",
    });
  } catch (err) {
    console.log("Delete Service Error:", err);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server error"));
  }
});


export default router;
