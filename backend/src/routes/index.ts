import { Router } from 'express';
import authRoutes from './auth.routes.js';
import jobRoutes from './jobs.routes.js';
import routeRoutes from './route.routes.js';
import placeRoutes from './place.routes.js';
import reportRoutes from './report.routes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/jobs', jobRoutes);
router.use('/routes', routeRoutes);
router.use('/places', placeRoutes);
router.use('/reports', reportRoutes);

export default router;
