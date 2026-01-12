import { Router } from "express";
import Style from "../model/serviceModel.js";
import Owner from "../model/ownerModel.js";
import { send } from "../helper/responseHelper.js";
import { RESPONSE } from "../config/global.js";

const router = Router();

router.get("/allstyles", async (req, res) => {
  try {
    const styles = await Style.find().lean();

    // Fetch owner name for each style
    for (let style of styles) {
      const owner = await Owner.findById(style.ownerName).lean();
      style.ownerName = owner?.username || "Unknown Tiffin Home";
    }

    return send(res, RESPONSE.SUCCESS, { styles });
  } catch (err) {
    console.log("Get Styles Error:", err);
    return send(res, RESPONSE.UNKNOWN_ERROR);
  }
});

export default router;
