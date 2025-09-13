const express = require('express')
const router = express.Router()

const { addnewReel } = require('../controllers/addReelController')
const { getallReels } = require('../controllers/getallReelsController')
const { getreelbyID } = require('../controllers/getReelbyIDController')


router.post('/add-new-reel', addnewReel)
router.get('/get-all-reels', getallReels)
router.get('/get-reel/:id', getreelbyID)



module.exports = router