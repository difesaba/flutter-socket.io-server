const { io } = require('../index');
const Bands = require('../models/bands');
const Band = require('../models/band');


const bands = new Bands();

bands.addBand(new Band('Queen'));
bands.addBand(new Band('Bon Jovi'));
bands.addBand(new Band('Heroes del silencio'));
bands.addBand(new Band('Metalica'));


console.log(bands)
//Mesajes de Sockets
io.on('connection', client => {
    console.log('Ciente conectado')
    //client.on('event', data => { /* … */ });
    client.emit('active-bands', bands.getBands());



    client.on('disconnect', () => {
        console.log('Clente desconectado')
    });

    client.on('mensaje', (payload) => {
        console.log('Mensaje!!', payload)
        io.emit('mensaje', {
            admin: 'Nuevo Mensaje'
        })
    })



    client.on('emitir-mensaje', (payload) => {
        /// console.log(payload)
        client.broadcast.emit('nuevo-mensaje', payload);//todos memnos al q emitio
    })

    client.on('vote-band', (payload) => {
        console.log(payload)
        bands.voteBand(payload.id);
        io.emit('active-bands', bands.getBands())
    })


    client.on('add-band', (payload) => {
        const newBand = new Band(payload.name);
        bands.addBand(newBand);
        io.emit('active-bands', bands.getBands())
    })

    client.on('delete-band', (payload) => {

        bands.deleteBand(payload.id);
        io.emit('active-bands', bands.getBands())
    })
});
