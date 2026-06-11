import { Router } from 'express';
import { getHome, getHealth, postData } from '../controllers/mainController';

const router: Router = Router();

router.get('/', getHome);
router.get('/health', getHealth);
router.post('/data', postData);

export default router;
