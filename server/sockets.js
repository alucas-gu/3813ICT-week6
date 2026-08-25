module.exports = {
  connect: function(io, PORT) {
    io.on('connection',(socket) => {
      //when connection requested output:
      console.log('user connection on port ' + PORT + ' : ' + socket.id);

      //when message comes, emit back to all socked with message
        socket.on('message',(message) => {
          io.emit('message', message);
        })
    });
  }
}
