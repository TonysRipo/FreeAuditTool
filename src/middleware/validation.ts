export const validateWorkpaper = (req, res, next) => {
    const { title, description, dueDate } = req.body;

    if (!title || typeof title !== 'string') {
        return res.status(400).json({ error: 'Title is required and must be a string.' });
    }

    if (!description || typeof description !== 'string') {
        return res.status(400).json({ error: 'Description is required and must be a string.' });
    }

    if (!dueDate || isNaN(new Date(dueDate).getTime())) {
        return res.status(400).json({ error: 'Due date is required and must be a valid date.' });
    }

    next();
};

export const validateEvidence = (req, res, next) => {
    const { workpaperId, file } = req.body;

    if (!workpaperId || typeof workpaperId !== 'string') {
        return res.status(400).json({ error: 'Workpaper ID is required and must be a string.' });
    }

    if (!file || typeof file !== 'object') {
        return res.status(400).json({ error: 'File is required and must be an object.' });
    }

    next();
};

export const validateIssue = (req, res, next) => {
    const { title, description, status } = req.body;

    if (!title || typeof title !== 'string') {
        return res.status(400).json({ error: 'Title is required and must be a string.' });
    }

    if (!description || typeof description !== 'string') {
        return res.status(400).json({ error: 'Description is required and must be a string.' });
    }

    if (!status || !['open', 'closed', 'in-progress'].includes(status)) {
        return res.status(400).json({ error: 'Status is required and must be one of: open, closed, in-progress.' });
    }

    next();
};

export const validateAuditUniverse = (req, res, next) => {
    const { entityName, description } = req.body;

    if (!entityName || typeof entityName !== 'string') {
        return res.status(400).json({ error: 'Entity name is required and must be a string.' });
    }

    if (!description || typeof description !== 'string') {
        return res.status(400).json({ error: 'Description is required and must be a string.' });
    }

    next();
};