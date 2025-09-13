const express = require('express')
const router = express.Router()
const { addPosttogroup } = require('../controllers/addPostController')
const { creategroup } = require('../controllers/createController')
const { getgroupbyID } = require('../controllers/getbyIDController')

router.post('/add-post-to-group', addPosttogroup)
router.post('/create-group', creategroup)
router.get('/get-group/:id', getgroupbyID)

module.exports = router