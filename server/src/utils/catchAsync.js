// Express 4 does not forward rejected promises to the error handler on its own.
function catchAsync(handler) {
  return (req, res, next) => {
    Promise.resolve(handler(req, res, next)).catch(next);
  };
}

module.exports = catchAsync;
