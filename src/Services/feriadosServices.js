const axios = require('axios');

const apiFeriados = axios.create({
    baseURL: 'https://api.argentinadatos.com/v1/',
    timeout: 5000,
});

async function getFeriados(anio) {
    try {
        const response = await apiFeriados.get(`feriados/${anio}`);
        const feriados = response.data;
        return feriados;
    } catch (error) {
        console.error("Error al obtener feriados desde la API externa:", error.message);
        throw new Error('No se pudieron obtener los feriados.'); 
    }
}

module.exports = {getFeriados};