import { asyncHandler } from "../utils/asyncHandler.js";
import * as siteService from "../services/siteService.js";

export const list = asyncHandler(async(req, res) => {
    res.json(await siteService.listMySites(req.user._id));
});

export const create = asyncHandler(async(req, res) => {
    const site = await siteService.createSite(req.user._id, req.body);
    res.status(201).json(site);
});

export const update = asyncHandler(async(req, res) => {
    const site = await siteService.updateSite(req.user._id, req.params.id, req.body);
    res.json(site);
})
