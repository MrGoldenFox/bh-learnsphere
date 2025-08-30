const mongoose = require('mongoose');
let mongodInstance = null;

async function connect() {
  const uri = process.env.MONGODB_URI;
  if (uri && uri.length > 0) {
    await mongoose.connect(uri);
    console.log('[DB] Connected to external MongoDB');
    return;
  }
  const { MongoMemoryServer } = require('mongodb-memory-server');
  mongodInstance = await MongoMemoryServer.create({ instance: { dbName: 'learnsphere' } });
  const memUri = mongodInstance.getUri();
  await mongoose.connect(memUri);
  console.log('[DB] Connected to in-memory MongoDB');
}

module.exports = { connect };
