const express = require('express');
const { body } = require('express-validator');
const {
  createMoment,
  getMoments,
  getMomentById,
  updateMoment,
  deleteMoment
} = require('../controllers/moment.controller');
const { protect } = require('../middleware/auth.middleware');
const validate = require('../middleware/validation.middleware');
const upload = require('../middleware/upload.middleware');

const router = express.Router();

router.use(protect);

router.get('/', getMoments);
router.get('/:id', getMomentById);

router.post(
  '/',
  upload.single('imageUrl'),
  [
    body('title')
      .trim()
      .notEmpty()
      .isLength({ max: 50 })
      .withMessage('Title must be 1 to 50 characters')
  ],
  validate,
  createMoment
);

router.put(
  '/:id',
  upload.single('imageUrl'),
  [
    body('comment')
      .optional()
      .trim()
      .isLength({ max: 100 })
      .withMessage('Comment must be up to 100 characters')
  ],
  validate,
  updateMoment
);

router.delete('/:id', deleteMoment);

module.exports = router;