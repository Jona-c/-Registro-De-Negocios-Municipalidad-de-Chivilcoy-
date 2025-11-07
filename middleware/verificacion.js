const autenticarMiddleware = (rolesPermitidos) => {
    return (req, res, next) => {
        if (!req.session.user || !rolesPermitidos.includes(req.session.user.role)) {
            return res.redirect('/');
        }
        next();
    };
};

module.exports = autenticarMiddleware;