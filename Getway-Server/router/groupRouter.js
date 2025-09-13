const express = require('express')
const router = express.Router()

const { addPosttogroup } = require('../controllers/group/addPostController')
const { creategroup } = require('../controllers/group/createController')
const { getgroupbyID } = require('../controllers/group/getbyIDController')

router.post('/add-post-to-group', addPosttogroup)
router.post('/create-group', creategroup)
router.get('/get-group/:id', getgroupbyID)

module.exports = router