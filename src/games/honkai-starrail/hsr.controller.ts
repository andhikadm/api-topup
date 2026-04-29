import { Request, Response } from "express";
import * as hsrService from "./hsr.services";
import { sendSuccess, sendError } from "../../utils/response";

export const getHSRUserInfo = async (req: Request, res: Response) => {
  try {
    const { userId, serverId } = req.body;
    if (!userId || !serverId) return sendError(res, "UserId dan ServerId diperlukan");

    const result = await hsrService.checkHSRUser({ userId, serverId });
    return sendSuccess(res, result);
  } catch (error: any) {
    return sendError(res, "ID tidak ditemukan , coba periksa kembali", 404);
  }
};