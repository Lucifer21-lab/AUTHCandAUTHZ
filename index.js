
const express = require('express');
const app = express();

require('dotenv').config();
const PORT = process.env.Port || 3000;

app.use(express.json());

const connectWithDB = require('./Config/db')
connectWithDB.connect();

const apiRoutes = require("./Routes/user")
app.use('/api/v1', apiRoutes);

app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
})