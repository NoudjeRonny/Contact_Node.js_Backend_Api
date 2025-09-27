import { Constant } from '../constant.js';
// Ensure the correct path and file extension
const errorHandler = (err, req, res, next) => {
    const statusCode = res.statusCode ? res.statusCode : 500;
    switch (statusCode) {
        case Constant.FORBIDDEN:
            res.json({
                title: "Validation Failed",
                message: err.message,
                stackTrace: err.stack
            });
            break;
        case Constant.NOT_FOUND:
            res.json({
                title: "Not Found",
                message: err.message,
                stackTrace: err.stack
            });
            break;

        case Constant.UNAUTHORIZED:
            res.json({
                title: "Unauthorized User",
                message: err.message,
                stackTrace: err.stack
            });
            break;
        case Constant.VALIDATION_ERROR:
            res.json({
                title: "Validation Error",
                message: err.message,
                stackTrace: err.stack
            });
            break;
        case Constant.SERVER_ERROR:
            res.json({
                title: "Server Error",
                message: err.message,
                stackTrace: err.stack
            });
            break;
        default:
            console.log("No error all is good");

            break;
    }

};
export default errorHandler;