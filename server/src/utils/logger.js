// The single place the server writes to the console.
const logger = {
  info: (message) => console.info(message),
  error: (message) => console.error(message),
};

module.exports = logger;
