const express = require('express');
const router = express.Router();
const requestAuthentication = require('../Middleware/RequestAuthentication');
const { getAllTasks, getTaskById, createTask, updateTask, deleteTask } = require('../Controllers/TaskManagerController');
const { request } = require('../app');

router.get('/tasks', requestAuthentication, getAllTasks);
router.get('/tasks/:id', requestAuthentication, getTaskById);
router.post('/tasks',requestAuthentication,createTask);
router.put('/tasks/:id', requestAuthentication, updateTask);
router.delete('/tasks/:id', requestAuthentication, deleteTask);

module.exports = router;