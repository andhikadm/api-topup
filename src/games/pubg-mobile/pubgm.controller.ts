import { Request, Response } from "express";
import * as pubgmService from "./pubgm.services";
import { sendSuccess, sendError } from "../../utils/response";

export const getPUBGMUserInfo = async (req: Request, res: Response) => {
  try {
    const { userId } = req.body;
    if (!userId ) return sendError(res, "UserId diperlukan");

    const result = await pubgmService.checkPUBGMUser({ userId });
    return sendSuccess(res, result);
  } catch (error: any) {
    return sendError(res, "ID tidak ditemukan , coba periksa kembali", 404);
  }
};