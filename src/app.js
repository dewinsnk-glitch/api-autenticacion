const express = require('express');

const app = express();

const authRoutes = require('./routes/auth.routes');

app.use(express.json());

app.use('/api', authRoutes);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});