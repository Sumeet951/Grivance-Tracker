const express = require('express');
const router = express.Router();


// const Complaint = require('../models/complaint'); // or your actual model name
const department = require('../models/department');
const { searchdepartment, createdepartment, updatedepartment, deletedepartment, onedepartmentfetch, alldepartmentfetch } = require('../controllers/department');
const { authorizedRoles } = require('../middleware/auth.middleware');

// Search route
router.get('/search', searchdepartment);
//create route
router.post('/create',authorizedRoles('Admin'),createdepartment);
//update
router.put('/update/:id',authorizedRoles('Admin'),updatedepartment);
//fetchonecomplaint
router.get('/fetch/:id',authorizedRoles('Admin'),onedepartmentfetch);
// fetchalldepartment
router.get('/fetch',alldepartmentfetch);

router.delete('/delete/:id',deletedepartment);
//


module.exports = router;
