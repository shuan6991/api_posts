import express from 'express'

const app = express()

app.use(express.json())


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