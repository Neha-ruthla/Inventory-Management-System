const errorHandler = (error, req, res, next) => {
  console.error(error.message);

  if (error.code === 11000) {
    return res.status(400).json({ message: 'SKU already exists' });
  }

  if (error.name === 'ValidationError') {
    return res.status(400).json({ message: error.message });
  }

  if (error.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid product ID' });
  }

  res.status(500).json({ message: 'Something went wrong' });
};

module.exports = errorHandler;
