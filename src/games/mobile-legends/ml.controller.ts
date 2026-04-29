import { Request, Response } from "express";
import * as mlService from "./ml.services";
import { sendSuccess, sendError } from "../../utils/response";

export const getMLUserInfo = async (req: Request, res: Response) => {
  try {
    const { userId, zoneId } = req.body;
    if (!userId || !zoneId) return sendError(res, "UserId dan ZoneId diperlukan");

    const result = await mlService.checkMLUser({ userId, zoneId });
    return sendSuccess(res, result);
  } catch (error: any) {
    return sendError(res, "ID tidak ditemukan , coba periksa kembali", 404);
  }
};