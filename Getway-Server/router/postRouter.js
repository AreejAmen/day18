const express = require('express')
const router = express.Router()

const { addnewPost } = require('../controllers/post/addpostController')
const { deletePostbyID } = require('../controllers/post/deletepostController')
const { getPostbyID } = require('../controllers/post/getpostController')

router.post('/add-post', addnewPost)
router.delete('/delete-post/:id', deletePostbyID)
router.get('/get-post/:id', getPostbyID)

module.exports = router