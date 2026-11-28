import express from 'express'
import router from './src/routes/indexRouter.js'


const app = express()

app.use(express.json())


app.use(router);


app.get('/helmet', (req, res)=>{
    res.status(200).json({
        success:'ok',
        message: 'Api conectada correctamente'
    })
})

app.use((err, req, res, next)=>{
    console.log(err)
    res.status(500).json({
        success: 'False',
        message: 'Ocurrio un error'
    })
})



export default app