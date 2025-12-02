//index.js

require('dotenv').config({path: 'configuracion.env'})

const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();

const PORT = process.env.PORT || 3000;
const API_KEY = process.env.API_KEY;

app.use(cors()); //Aqui configuro CORS para permitir

//ruta de prueba

app.get('/', async (req, res) => {
    res.send('Servidor Express funcionando');
});

//ruta siguiente
app.get('/convert', async (req, res) => {
    try {
        const base = req.query.base;
        const target = req.query.target;

        if (!base || !target) {
            return res.status(400).json({ error: "Debes incluir base y target" });
        }

        const url = `https://v6.exchangerate-api.com/v6/${API_KEY}/latest/${base}`;

        const respuesta = await axios.get(url);
        const rate = respuesta.data.conversion_rates[target];

        res.json({
            base,
            target,
            rate
        });

    } catch (error) {
        console.error("Error:", error);
        res.status(500).json({ error: "Error obteniendo datos" });
    }
});



app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});


//SOLO PIDE USD

// async function fetchData() {
//     try {
//             let respuesta = await fetch(`https://v6.exchangerate-api.com/v6/${process.env.API_KEY}/latest/USD`)
//             let json = await respuesta.json();
//             return json;
//     } catch(error){
//         console.error('Error fetching DATA:' , error)
//     }
// }


// async function fetchData() {
//     {
//         fetch(`https://v6.exchangerate-api.com/v6/${process.env.API_KEY}/latest/USD`)
//             .then(response => response.json())
//             .then(data => console.log(data))
//             .catch(error => console.error('Error fetching data:', error));
//     }
// }