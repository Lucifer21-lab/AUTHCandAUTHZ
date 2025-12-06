
const mongoose = require('mongoose');
require('dotenv').config();
const dbURL = process.env.DATABASEURL;

exports.connect = () => {

    mongoose.connect(dbURL, {
        // useNewUrlParser: true,
        // useUnifiedTopology: true
    }).then(() => {
        console.log("DB connected Successfully");
    }).catch((err) => {
        console.log("Error in Database Connection");
        console.error(err);
        process.exit(1);
    })
}

mongoose.connection.on('connected', () => {
    console.log('Mongoose connected to DB');
});

mongoose.connection.on('error', (err) => {
    console.log('Mongoose connection error:', err);
});

mongoose.connection.on('disconnected', () => {
    console.log('Mongoose disconnected');
});