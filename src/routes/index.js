const express = require('express');
const router = express.Router();

// Importar rotas específicas
const homeRoutes = require('./home');

// Usar as rotas
router.use('/', homeRoutes);
 
router.get('/gabinete', function (req, res) {
    res.render('gabinete');
})
router.get('/quizgabinete', function (req, res) {
    res.render('quizgabinete');
})
router.get('/internet', function (req, res) {
    res.render('internet');
})



// Aqui você pode adicionar outras rotas no futuro:
// const userRoutes = require('./user');
// const adminRoutes = require('./admin');
// router.use('/user', userRoutes);
// router.use('/admin', adminRoutes);

module.exports = router;