// for routes that do not exist
const notFound = (req, res) => {
  res.status(404).json({ message: `Route not found - ${req.originalUrl}` });
};

// catches errors that are not handled inside the routes
const errorHandler = (err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Invalid JSON in request body' });
  }

  console.log(err);
  res.status(500).json({ message: 'Something went wrong' });
};

module.exports = { notFound, errorHandler };
