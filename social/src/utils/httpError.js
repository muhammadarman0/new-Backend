import mongoose from "mongoose";

export const httpError = (message, statusCode = 400) =>
  Object.assign(new Error(message), { statusCode });

export const checkId = (id, name = "id") => {
  if (!mongoose.isObjectIdOrHexString(id)) throw httpError(`Invalid ${name}`, 400);
};
