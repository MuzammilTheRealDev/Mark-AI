require('dotenv').config()
const app = require('./src/app')
const connectDB = require('./src/db/db')
const { createServer } = require("http");
const socketServerSetup = require('./src/socket/socker.server');

connectDB()
const httpServer = createServer(app);
socketServerSetup(httpServer)

httpServer.listen(3000, () => {
    console.log('Server is running on http://localhost:3000')
})