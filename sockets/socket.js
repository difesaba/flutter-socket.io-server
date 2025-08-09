const {io} =  require('../index');
//Mesajes de Sockets
io.on('connection', client => {
    console.log('Ciente conectado')
  //client.on('event', data => { /* … */ });
  client.on('disconnect', () => {
    console.log('Clente desconectado')
  });

  client.on('mensaje',(payload)=>{
    console.log('Mensaje!!', payload)
    io.emit('mensaje',{
        admin:'Nuevo Mensaje'
    })
  })
});
