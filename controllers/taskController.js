const Task = require('../models/Task');
const { validationResult } = require('express-validator');

// @desc    Get tasks for logged in user
// @route   GET /api/tasks
// @access  Private
const getTasks = async (req, res, next) => {
    try {
        // Pagination parameters
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        const tasks = await Task.find({ userId: req.user._id })
            .skip(skip)
            .limit(limit)
            .sort({ createdAt: -1 }); // newest first

        const total = await Task.countDocuments({ userId: req.user._id });

        res.status(200).json({
            success: true,
            count: tasks.length,
            total,
            page,
            pages: Math.ceil(total / limit),
            data: tasks,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Create new task
// @route   POST /api/tasks
// @access  Private
const createTask = async (req, res, next) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            res.status(400);
            throw new Error(errors.array()[0].msg);
        }

        const { title, description, status, priority, dueDate } = req.body;

        const task = await Task.create({
            title,
            description,
            status,
            priority,
            dueDate,
            userId: req.user._id,
        });

        res.status(201).json({
            success: true,
            data: task,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Update task
// @route   PUT /api/tasks/:id
// @access  Private
const updateTask = async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            res.status(404);
            throw new Error('Task not found');
        }

        // Check for user ownership
        if (task.userId.toString() !== req.user._id.toString()) {
            res.status(401);
            throw new Error('User not authorized to update this task');
        }

        const updatedTask = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true, // returns the updated document
                runValidators: true,
            }
        );

        res.status(200).json({
            success: true,
            data: updatedTask,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Delete task
// @route   DELETE /api/tasks/:id
// @access  Private
const deleteTask = async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            res.status(404);
            throw new Error('Task not found');
        }

        // Check for user ownership
        if (task.userId.toString() !== req.user._id.toString()) {
            res.status(401);
            throw new Error('User not authorized to delete this task');
        }

        await task.deleteOne();

        res.status(200).json({
            success: true,
            data: {},
            message: 'Task deleted successfully',
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getTasks,
    createTask,
    updateTask,
    deleteTask,
};
