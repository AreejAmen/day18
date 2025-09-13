const express = require('express')
const router = express.Router()

const { addnewPost } = require('../controllers/addpostController')
const { deletePostbyID } = require('../controllers/deletepostController')
const { getPostbyID } = require('../controllers/getpostController')

router.post('/add-new-post', addnewPost)
router.delete('/delete-post/:id', deletePostbyID)
router.get('/get-post/:id', getPostbyID)

module.exports = router