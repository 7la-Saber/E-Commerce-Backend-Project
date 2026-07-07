// Central Error Handler
const errorHandler = (err, req, res, next) => {
    // If status code is 200 but it's an error, force it to 500 (Server Error)
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    
    res.status(statusCode).json({
        message: err.message,
        // Show the stack trace only in development mode, not in production
        stack: process.env.NODE_ENV === 'production' ? null : err.stack,
    });
};

module.exports = { errorHandler };