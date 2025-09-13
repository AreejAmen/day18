const express = require('express')
const router = express.Router()

const { addnewReel } = require('../controllers/reel/addReelController')
const { getallReels } = require('../controllers/reel/getallReelsController')
const { getreelbyID } = require('../controllers/reel/getReelbyIDControoler')

router.post('/add-new-reel', addnewReel)
router.get('/get-all-reels', getallReels)
router.get('/get-reel/:id', getreelbyID)

module.exports = router