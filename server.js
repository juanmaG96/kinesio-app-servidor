const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');

const pacienteRoutes = require('./src/Routes/pacienteRoutes');
const kinesiologoRoutes = require('./src/Routes/kinesiologoRoutes');
const turnoRoutes = require('./src/Routes/turnoRoutes');
const historialRoutes = require('./src/Routes/historialRoutes');
const authRoutes = require('./src/Routes/authRoutes');
const feriadosRoutes = require('./src/Routes/feriadosRoutes');

const app = express();

app.use(express.json());
app.use(cors());
const prisma = new PrismaClient();

// registrar las rutas
app.use('/pacientes', pacienteRoutes);
app.use('/kinesiologos', kinesiologoRoutes);
app.use('/turnos', turnoRoutes);
app.use('/historial', historialRoutes);
app.use('/auth', authRoutes);
app.use('/feriados', feriadosRoutes);

//configuramos puerto al cual se conectara el servidor
const port = process.env.PORT || 4000;
app.listen(port, () => {
    console.log('Server is running on http://localhost:4000'); 
});
//npm run dev   