require('./src/Config/setup'); // Configuración global (BigInt)

const express = require('express');
const cors = require('cors');

const pacienteRoutes = require('./src/Routes/pacienteRoutes');
const kinesiologoRoutes = require('./src/Routes/kinesiologoRoutes');
const turnoRoutes = require('./src/Routes/turnoRoutes');
const historialRoutes = require('./src/Routes/historialRoutes');
const authRoutes = require('./src/Routes/authRoutes');
const feriadosRoutes = require('./src/Routes/feriadosRoutes');
const errorHandler = require('./src/Middleware/errorHandler');

const app = express();

app.use(express.json());
app.use(cors());

// registrar las rutas con prefijo /api/v1
app.use('/api/v1/pacientes', pacienteRoutes);
app.use('/api/v1/kinesiologos', kinesiologoRoutes);
app.use('/api/v1/turnos', turnoRoutes);
app.use('/api/v1/historial', historialRoutes);
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/feriados', feriadosRoutes);

// Manejo Global de Errores
app.use(errorHandler);

//configuramos puerto al cual se conectara el servidor
const port = process.env.PORT || 4000;
app.listen(port, () => {
    console.log('Server is running on http://localhost:4000'); 
});
//npm run dev   