const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const { SALT_ROUNDS, TOKEN_SECRET } = process.env;

function hashPass(passNueva) {
    return bcrypt.hash(passNueva, parseInt(SALT_ROUNDS));
}

function verificarPass(passNueva, passHash) {
    return bcrypt.compare(passNueva, passHash);
}

function crearToken(user) {
    const payload = {
        id: user.Id_usuario,
        nombre: user.nombre,
        rol: user.rol
    };

    return jwt.sign(payload, TOKEN_SECRET, {
        expiresIn: "7d"
    });
}

function hashCodigo(codigo) {
    return bcrypt.hash(codigo, parseInt(SALT_ROUNDS));
}

function verificarCodigo(codigo, codigoHash) {
    return bcrypt.compare(codigo, codigoHash);
}

function crearTokenRecuperacion(idUsuario, idRecuperacion) {
    const payload = {
        id: idUsuario,
        idRecuperacion: idRecuperacion,
        tipo: "recuperacion"
    };

    return jwt.sign(payload, TOKEN_SECRET, {
        expiresIn: "10m"
    });
}

module.exports = {
    hashPass,
    verificarPass,
    crearToken,
    hashCodigo,
    verificarCodigo,
    crearTokenRecuperacion
};
