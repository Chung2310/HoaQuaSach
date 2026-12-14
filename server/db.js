import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/hoaquasach';
const username = process.env.MONGODB_USER;
const password = process.env.MONGODB_PASSWORD;
const options = { serverSelectionTimeoutMS: 5000 };

if (username && password) {
  // Explicit credentials and authSource in the URI take precedence, as in ERP.
  if (!/^mongodb(?:\+srv)?:\/\/[^/?]*@/i.test(uri)) {
    options.auth = { username, password };
  }
  if (!/[?&]authSource=/i.test(uri)) {
    options.authSource = process.env.MONGODB_AUTH_SOURCE || 'admin';
  }
}

console.log("connect db");

export const client = new MongoClient(uri, options);
export const db = client.db(process.env.MONGODB_DB || undefined);
