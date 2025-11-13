require('dotenv').config();
const mongoose = require('mongoose');

const dbstate = [{
    value: 0,
    label: "Disconnected"

},
{
    value: 1,
    label: "Connected"

},
{
    value: 2,
    label: "Connecting"

},
{
    value: 3,
    label: "Disconnecting"

}];

const connection = async () => {
    // support either MONGODB_URI (common) or MONGO_DB_URL (original)
    const mongoUri = process.env.MONGODB_URI || process.env.MONGO_DB_URL;
    if (!mongoUri) {
        console.error('Missing MongoDB URI. Set MONGODB_URI or MONGO_DB_URL in your .env');
        throw new Error('Missing MongoDB URI');
    }
    await mongoose.connect(mongoUri);
    const state = Number(mongoose.connection.readyState);
    console.log(dbstate.find(f => f.value === state).label, "to database"); // connected to db

}
  module.exports = connection;