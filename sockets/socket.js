const {io} = require('../index');
//Socket messages
io.on('connection',client =>{
  console.log('New client connected');

  client.on('disconnect', () => {
    console.log('Client disconnected');
  });


client.on('message', (message) => {
  console.log('Received message:', message);
  // io.emit('message', message);


io.emit('message', {admin: 'New message', message: message});
});

})