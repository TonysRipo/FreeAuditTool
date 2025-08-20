export const authenticate = (req, res, next) => {
    // Check if the user is authenticated
    if (req.isAuthenticated()) {
        return next();
    }
    // If not authenticated, return a 401 Unauthorized response
    res.status(401).json({ message: 'Unauthorized' });
};