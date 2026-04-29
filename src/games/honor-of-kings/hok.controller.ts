import { Request, Response } from "express";
import * as hokService from "./hok.services";
import { sendSuccess, sendError } from "../../utils/response";

export const getHOKUserInfo = async (req: Request, res: Response) => {
  try {
    const { userId } = req.body;
    if (!userId) return sendError(res, "UserId diperlukan");

    const result = await hokService.checkHOKUser({ userId });
    return sendSuccess(res, result);
  } catch (error: any) {
    return sendError(res, "ID tidak ditemukan , coba periksa kembali", 404);
  }
};