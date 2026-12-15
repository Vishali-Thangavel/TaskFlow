const mongoose = require('mongoose');
module.exports = async uri => {
  if (!uri) throw new Error('MONGODB_URI is required');
  await mongoose.connect(uri, {serverSelectionTimeoutMS: 5000});
};
