const Moment = require('../models/Moment');

const normalizeTags = (tags) => {
  if (!tags) return [];
  if (Array.isArray(tags)) return tags.map(tag => String(tag).trim()).filter(Boolean);
  return String(tags)
    .split(',')
    .map(tag => tag.trim())
    .filter(Boolean);
};

const createMoment = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Image is required' });
    }

    const imageUrl = `/uploads/${req.file.filename}`;
    const moment = await Moment.create({
      userId: req.user._id,
      imageUrl,
      tags: normalizeTags(req.body.tags),
      title: req.body.title
    });

    res.status(201).json({ success: true, message: 'Moment created successfully', data: moment });
  } catch (error) {
    next(error);
  }
};

const getMoments = async (req, res, next) => {
  try {
    const moments = await Moment.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: moments.length, data: moments });
  } catch (error) {
    next(error);
  }
};

const getMomentById = async (req, res, next) => {
  try {
    const moment = await Moment.findOne({ _id: req.params.id, userId: req.user._id });
    if (!moment) {
      return res.status(404).json({ success: false, message: 'Moment not found' });
    }
    res.status(200).json({ success: true, data: moment });
  } catch (error) {
    next(error);
  }
};

const updateMoment = async (req, res, next) => {
  try {
    const moment = await Moment.findOne({ _id: req.params.id, userId: req.user._id });
    if (!moment) {
      return res.status(404).json({ success: false, message: 'Moment not found' });
    }

    if (req.body.comment !== undefined) moment.comment = req.body.comment;
    if (req.body.tags !== undefined) moment.tags = normalizeTags(req.body.tags);
    if (req.file) moment.imageUrl = `/uploads/${req.file.filename}`;

    await moment.save();
    res.status(200).json({ success: true, message: 'Moment updated successfully', data: moment });
  } catch (error) {
    next(error);
  }
};

const deleteMoment = async (req, res, next) => {
  try {
    const moment = await Moment.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!moment) {
      return res.status(404).json({ success: false, message: 'Moment not found' });
    }
    res.status(200).json({ success: true, message: 'Moment deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = { createMoment, getMoments, getMomentById, updateMoment, deleteMoment };