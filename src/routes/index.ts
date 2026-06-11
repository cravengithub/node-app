import { Router } from 'express';
import { getHome, getHealth } from '../controllers/mainController';

const mainRoutes = Router();

// Define routes
mainRoutes.get('/', getHome);
mainRoutes.get('/health', getHealth);

export default mainRoutes;
