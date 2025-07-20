function getMongoURI() {
  if (process.env.NODE_ENV === 'development') {
    return 'mongodb://mongodb:27017/test';
  } else {
    return `mongodb+srv://${process.env.MONGODB_USER}:${process.env.MONGODB_PASSWORD}@frankfurt-cluster.tzjeb.mongodb.net/production?retryWrites=true&w=majority&appName=frankfurt-cluster`;
  }
}

const config = {
  mongoURI: getMongoURI(),
};

module.exports = config;
