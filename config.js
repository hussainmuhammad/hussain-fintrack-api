function getMongoURI(database) {
  const isDockerCompose =
    process.env.DOCKER_COMPOSE === 'true' ||
    process.env.MONGODB_HOST === 'mongodb';

  if (isDockerCompose) {
    // Docker Compose: Use local MongoDB container
    console.log('🐳 Using local MongoDB container');
    return 'mongodb://mongodb:27017/test';
  } else {
    // npm start or production: Use MongoDB Atlas
    console.log('☁️  Using MongoDB Atlas');
    return `mongodb+srv://${process.env.MONGODB_USER}:${process.env.MONGODB_PASSWORD}@frankfurt-cluster.tzjeb.mongodb.net/${database}?retryWrites=true&w=majority&appName=frankfurt-cluster`;
  }
}

const isDevelopment = process.env.NODE_ENV === 'development';

const config = {
  mongoURI: getMongoURI(isDevelopment ? 'test' : 'production'),
};

module.exports = config;
