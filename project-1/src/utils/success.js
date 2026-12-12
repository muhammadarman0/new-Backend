const succesRes = (
  statusCode,
  status,
  message,
  data = undefined,
  token = null,
  res,
) => {
  res.status(statusCode).json({
    status: status,
    message: message,
    data: data,
    token: token,
  });
};

export { succesRes };
