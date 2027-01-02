// four arguments tell Express this one is for errors
const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  // bad JSON from the client is 400, everything else is our fault
  const status = err.status || 500;
  const message = status === 500 ? "Internal Server Error" : err.message;
  res.status(status).json({ message });
};

export default errorHandler;
