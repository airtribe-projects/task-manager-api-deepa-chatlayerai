const fs = require('fs');
const path = require('path');
const taskData = require('../task.json');
const allTasks = taskData.tasks;


// Load tasks from task.json
const tasksFilePath = path.join(__dirname, '../task.json');

function getTasks() {
  const data = fs.readFileSync(tasksFilePath, 'utf-8');
  return JSON.parse(data).tasks;
}

function saveTasks(tasks) {
  fs.writeFileSync(tasksFilePath, JSON.stringify({ tasks }, null, 2));
}

function getAllTasks(req, res) {
    res.json({
        success: true,
        data: allTasks,
        size: allTasks.length
    });
}

function getTaskById(req, res) {
    const taskId = parseInt(req.params.id);
    const task = allTasks.find(t => t.id === taskId);

    if(!task) {
       return res.status(404).json({
         success: false,
         error: 'Task not found'
       });
    }

    res.json({
        success: true,
        data: task
    })
}


function createTask(req, res) {
    const { title, description, completed } = req.body;
    
    if (!title || !description) {
        return res.status(400).json({
            success: false,
            error: 'Title and description are required'
        });
    }

    const newTask = {
        id: (allTasks.length + 1).toString(),
        title,
        description,
        completed: completed || false
    };

    allTasks.push(newTask);
    saveTasks(allTasks);

    res.status(201).json({
        success: true,
        data: newTask
    });
} 

function updateTask(req, res) {

  const { title, description, completed } = req.body;

  if (typeof completed !== 'boolean') {
    return res.status(400).json({ message: 'completed must be a boolean' });
  }

  const tasks = getTasks();
  const index = tasks.findIndex(t => t.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Task not found' });

  tasks[index] = { ...tasks[index], title, description, completed };
  saveTasks(tasks);
  res.status(200).json(tasks[index]);

}

function deleteTask(req, res) {
  const tasks = getTasks();
  const index = tasks.findIndex(t => t.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Task not found' });

  tasks.splice(index, 1);
  saveTasks(tasks);
  res.status(200).json({ message: 'Task deleted' });
}

module.exports = {
        getAllTasks,
        getTaskById,
        createTask,
        updateTask,
        deleteTask
};