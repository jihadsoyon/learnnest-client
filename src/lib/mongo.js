import { MongoClient } from "mongodb";

const globalForMongo = globalThis;

export function getMongoClient() {
  if (!globalForMongo._learnnestMongo) {
    globalForMongo._learnnestMongo = new MongoClient(process.env.MONGODB_URI, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
    });
  }
  return globalForMongo._learnnestMongo;
}