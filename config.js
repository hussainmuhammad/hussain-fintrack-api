const isDevelopment = process.env.NODE_ENV === "development";

function getMongoURI(database) {
  return `mongodb+srv://${process.env.MONGODB_USER}:${process.env.MONGODB_PASSWORD}@frankfurt-cluster.tzjeb.mongodb.net/${database}?retryWrites=true&w=majority&appName=frankfurt-cluster`;
}

const config = {
  mongoURI: getMongoURI(isDevelopment ? "test" : "production"),
  jwtSecret: process.env.JWT_SECRET,
};

module.exports = config;
