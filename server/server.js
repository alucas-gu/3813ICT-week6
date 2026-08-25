const express = require('express');
const app = express();
const cors = require('cors');
const { methods } = require('express/lib/utils');
const http = require('http').Server(app);
const io = require('socket.io')(http,{
    cors: {
      origin: 'http://localhost:4200',
      methods: ['GET', 'POST'],
    }
});
const sockets = require('./sockets.js');
const server = require('./listen.js');

// define port for server
const PORT = 3000;

//apply express middleware
app.use(cors());

//setup Socket
sockets.connect(io, PORT);

//Start server listening for requests
server.listen(http,PORT);
