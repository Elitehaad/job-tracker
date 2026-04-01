const router = require('express').Router();
const { body, validationResult } = require('express-validator');
const { PrismaClient } = require('@prisma/client');
const auth = require('../middleware/auth');

const prisma = new PrismaClient();

/**
 * GET /api/applications
 * Returns all applications for the authenticated user.
 * Supports optional query params: ?status=APPLIED&search=google
 */
router.get('/', auth, async (req, res) => {
  const { status, search } = req.query;

  // Always scope queries to the logged-in user
  const where = { userId: req.userId };

  if (status) where.status = status;

  // Case-insensitive search across company and role fields
  if (search) {
    where.OR = [
      { company: { contains: search, mode: 'insensitive' } },
      { role: { contains: search, mode: 'insensitive' } },
    ];
  }

  const applications = await prisma.application.findMany({
    where,
    orderBy: { appliedAt: 'desc' }, // Newest first
  });
  res.json(applications);
});

/**
 * GET /api/applications/stats
 * Returns a count of applications grouped by status.
 * Used by the dashboard to render stat cards.
 */
router.get('/stats', auth, async (req, res) => {
  const counts = await prisma.application.groupBy({
    by: ['status'],
    where: { userId: req.userId },
    _count: true,
  });

  // Transform array into { APPLIED: 3, INTERVIEW: 1, ... } shape
  const stats = counts.reduce((acc, { status, _count }) => ({ ...acc, [status]: _count }), {});
  res.json(stats);
});

/**
 * GET /api/applications/:id
 * Returns a single application by ID, only if it belongs to the user.
 */
router.get('/:id', auth, async (req, res) => {
  const app = await prisma.application.findFirst({
    where: { id: req.params.id, userId: req.userId },
  });
  if (!app) return res.status(404).json({ error: 'Not found' });
  res.json(app);
});

/**
 * POST /api/applications
 * Creates a new job application for the authenticated user.
 */
router.post(
  '/',
  auth,
  [body('company').trim().notEmpty(), body('role').trim().notEmpty()],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { company, role, status, jobUrl, location, salary, notes } = req.body;
    const app = await prisma.application.create({
      data: { company, role, status, jobUrl, location, salary, notes, userId: req.userId },
    });
    res.status(201).json(app);
  }
);

/**
 * PATCH /api/applications/:id
 * Updates an existing application. Only the owner can update.
 */
router.patch('/:id', auth, async (req, res) => {
  const existing = await prisma.application.findFirst({
    where: { id: req.params.id, userId: req.userId },
  });
  if (!existing) return res.status(404).json({ error: 'Not found' });

  const { company, role, status, jobUrl, location, salary, notes } = req.body;
  const updated = await prisma.application.update({
    where: { id: req.params.id },
    data: { company, role, status, jobUrl, location, salary, notes },
  });
  res.json(updated);
});

/**
 * DELETE /api/applications/:id
 * Deletes an application. Only the owner can delete.
 */
router.delete('/:id', auth, async (req, res) => {
  const existing = await prisma.application.findFirst({
    where: { id: req.params.id, userId: req.userId },
  });
  if (!existing) return res.status(404).json({ error: 'Not found' });

  await prisma.application.delete({ where: { id: req.params.id } });
  res.status(204).send();
});

module.exports = router;
