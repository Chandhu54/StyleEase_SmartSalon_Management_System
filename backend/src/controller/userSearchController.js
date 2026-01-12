import { Router } from "express";
import Style from "../model/serviceModel.js";
import Owner from "../model/ownerModel.js";
import { send, setErrmsg } from "../helper/responseHelper.js";
import { RESPONSE } from "../config/global.js";

const router = Router();

// 🔍 SEARCH STYLES
router.get("/search", async (req, res) => {
  try {
    const { query } = req.query;

    if (!query) {
      return send(res, setErrmsg(RESPONSE.REQURIED, "Search query"));
    }

    const searchRegex = new RegExp(query, "i");

    let styles = await Style.find({
      $or: [{ serviceName: searchRegex }, { description: searchRegex }],
    }).lean();

    const owners = await Owner.find({ username: searchRegex });

    if (owners.length > 0) {
      const ownerIds = owners.map((o) => o._id);
      const ownerStyles = await Style.find({
        ownerId: { $in: ownerIds },
      }).lean();

      styles = [...styles, ...ownerStyles];
    }

    // remove duplicates
    styles = [...new Map(styles.map((s) => [s._id.toString(), s])).values()];

    if (!styles.length) {
      return send(res, setErrmsg(RESPONSE.NO_DATA, "No matching styles"));
    }

    const finalData = await Promise.all(
      styles.map(async (style) => {
        const owner = await Owner.findById(style.ownerId).select("username");
        return {
          ...style,
          ownerName: owner?.username || "Unknown",
        };
      })
    );

    return send(res, RESPONSE.SUCCESS, { styles: finalData });
  } catch (error) {
    console.error("Search Error:", error);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server Error"));
  }
});

export default router;
