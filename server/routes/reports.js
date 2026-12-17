const express = require('express');
const Report = require('../models/Report');
const auth = require('../middleware/auth');

const router = express.Router();
router.use(auth);

const pick = ({ area, landmark, description, wasteType } = {}) =>
  ({ area, landmark, description, wasteType });
const isAdmin = (req) => req.user.role === 'admin';

router.post('/', async (req, res) => {
  if (isAdmin(req)) return res.status(403).json({ message: 'Only users can report' });
  const report = await Report.create({ ...pick(req.body), reportedBy: req.user.id });
  res.status(201).json(await report.populate('reportedBy', 'name email'));
});

router.get('/', async (req, res) => {
  const filter = isAdmin(req) ? {} : { reportedBy: req.user.id };
  res.json(await Report.find(filter).populate('reportedBy', 'name email').sort({ date: -1 }));
});

router.put('/:id', async (req, res) => {
  const report = await Report.findOne({ _id: req.params.id, reportedBy: req.user.id });
  if (!report) return res.status(404).json({ message: 'Report not found' });
  if (report.status !== 'Reported') return res.status(400).json({ message: 'Cannot edit now' });
  report.set(pick(req.body));
  await report.save();
  res.json(await report.populate('reportedBy', 'name email'));
});

router.patch('/:id/status', async (req, res) => {
  if (!isAdmin(req)) return res.status(403).json({ message: 'Admin only' });
  const report = await Report.findById(req.params.id);
  if (!report) return res.status(404).json({ message: 'Report not found' });
  report.status = (req.body || {}).status;
  await report.save();
  res.json(await report.populate('reportedBy', 'name email'));
});

router.delete('/:id', async (req, res) => {
  const report = await Report.findById(req.params.id);
  const own = report && String(report.reportedBy) === req.user.id;
  if (!report || (!isAdmin(req) && !own)) return res.status(404).json({ message: 'Report not found' });
  if (!isAdmin(req) && report.status !== 'Reported') return res.status(400).json({ message: 'Cannot delete now' });
  await report.deleteOne();
  res.json({ message: 'Deleted' });
});

router.use((err, req, res, next) => {
  res.status(400).json({ message: err.message });
});

module.exports = router;