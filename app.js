const express = require('express');
require('dotenv').config();
const app = express();
const TaskManagerRoutes = require('./Routes/TaskManagerRoutes');

const port = process.env.SERVER_PORT;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api/v1', TaskManagerRoutes);

app.listen(port, (err) => {
    if (err) {
        return console.log('Something bad happened', err);
    }
    console.log(`Server is listening on ${port}`);
});


module.exports = app;