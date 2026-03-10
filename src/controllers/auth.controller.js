let usuarios = [];

exports.register = (req, res) => {

    const { usuario, password } = req.body;

    if (!usuario || !password) {
        return res.status(400).json({
            error: "Usuario y contraseña son obligatorios"
        });
    }

    usuarios.push({ usuario, password });

    res.status(201).json({
        mensaje: "Usuario registrado correctamente"
    });
};

exports.login = (req, res) => {

    const { usuario, password } = req.body;

    const user = usuarios.find(
        u => u.usuario === usuario && u.password === password
    );

    if (!user) {
        return res.status(401).json({
            error: "Error en la autenticación"
        });
    }

    res.json({
        mensaje: "Autenticación satisfactoria"
    });
};