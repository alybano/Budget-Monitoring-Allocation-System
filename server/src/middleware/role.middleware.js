const roleMiddleware = (...allowedRoles) => {
    return (req, res, next) => {

        try {

            if (!req.user) {
                return res.status(401).json({
                    success: false,
                    message: "Unauthorized access."
                });
            }

            if (!allowedRoles.includes(req.user.role)) {
                return res.status(403).json({
                    success: false,
                    message: "Access denied. You do not have permission to perform this action."
                });
            }

            next();

        } catch (error) {

            next(error);

        }

    };
};

export default roleMiddleware;