// const fs = require('fs');

// //Devuelve la clave privada
// exports.readPrivateKey = () => {
//     let filePath = "./config/Keys/dev.key"
//     try {
//         let data = fs.readFileSync(filePath, 'utf8');
//         if(!data) {
//             console.log('No se pudo leer la clave privada');
//             return
//         }
//         return data
//     }
//     catch(error){
//         console.log('Error al leer la clave privada', error);
//     }
// }

// //Devuelve la clave pública
// exports.readPublicKey = () => {
//     let filePath = './config/Keys/dev.key.pub'
//     try {
//         let data = fs.readFileSync(filePath, 'utf8');
//         if(!data) {
//             console.log('No se pudo leer la clave pública');
//             return
//         }
//         return data
//     }
//     catch(error){
//         console.log('Error al leer la clave pública', error);
//     }
// }

const fs = require('fs');
const path = require('path');

// Devuelve la clave privada
exports.readPrivateKey = () => {
    const filePath = path.join(__dirname, 'Keys', 'dev.key');
    try {
        const data = fs.readFileSync(filePath, 'utf8');
        if (!data) {
            console.log('No se pudo leer la clave privada');
            return null;
        }
        return data;
    } catch (error) {
        console.error('Error al leer la clave privada:', error.message);
        return null;
    }
};

// Devuelve la clave pública
exports.readPublicKey = () => {
    const filePath = path.join(__dirname, 'Keys', 'dev.key.pub');
    try {
        const data = fs.readFileSync(filePath, 'utf8');
        if (!data) {
            console.log('No se pudo leer la clave pública');
            return null;
        }
        return data;
    } catch (error) {
        console.error('Error al leer la clave pública:', error.message);
        return null;
    }
};
