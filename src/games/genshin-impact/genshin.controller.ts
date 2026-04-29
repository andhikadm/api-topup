import { Request, Response } from "express";
import * as genshinService from "./genshin.services";
import { sendSuccess, sendError } from "../../utils/response";

export const getGenshinUserInfo = async (req: Request, res: Response) => {
  try {
    const { userId, serverId } = req.body;
    if (!userId || !serverId) return sendError(res, "UserId dan ServerId diperlukan");

    const result = await genshinService.checkGenshinUser({ userId, serverId });
    return sendSuccess(res, result);
  } catch (error: any) {
    return sendError(res, "ID tidak ditemukan , coba periksa kembali", 404);
  }
};