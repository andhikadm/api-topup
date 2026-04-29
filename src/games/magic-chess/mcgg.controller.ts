import { Request, Response } from "express";
import * as mcggService from "./mcgg.services";
import { sendSuccess, sendError } from "../../utils/response";

export const getMCGGUserInfo = async (req: Request, res: Response) => {
  try {
    const { userId, zoneId } = req.body;
    if (!userId ) return sendError(res, "UserId diperlukan");

    const result = await mcggService.checkMCGGUser({ userId, zoneId });
    return sendSuccess(res, result);
  } catch (error: any) {
    return sendError(res, "ID tidak ditemukan , coba periksa kembali", 404);
  }
};