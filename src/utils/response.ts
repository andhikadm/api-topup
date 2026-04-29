export const sendSuccess = (res: any, data: any, message = "Success") => {
  return res.status(200).json({
    status: true,
    message,
    data,
  });
};

export const sendError = (res: any, message: string, code = 400) => {
  return res.status(code).json({
    status: false,
    message,
  });
};