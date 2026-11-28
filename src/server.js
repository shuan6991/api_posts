import 'dotenv/config'
import app from '../app.js'


const PORT = process.env.PORT;

function server(){
    try{
        app.listen(PORT, ()=>{
            console.log(`El servidor esta escuchando por el puerto ${PORT}`)
        })
    }catch(error){
        console.error(`Error la conectarse al servidor ${message.error}`)
    }
}

server()