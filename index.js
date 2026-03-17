const  express = require('express');
const  app = express();
require('dotenv').config();
const  port = process.env.PORT;


//Node Server
const server = require('http').createServer(app);
const io = require('socket.io')(server);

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





// Path Publico
const path = require('path');
const publicPath = path.resolve(__dirname, 'public');

app.use(express.static(publicPath));




server.listen(port, (err) => {

if (err) {
return console.log('Error:', err);
}
  console.log(`Server is running on port: ${port}`);
});