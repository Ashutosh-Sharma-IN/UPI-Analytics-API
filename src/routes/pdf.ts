import { Router } from 'express';
import multer from 'multer';
import { parseProtectedStatementDemo } from '../lib/parserStub';

const router = Router();
const upload = multer({ limits: { fileSize: 20 * 1024 * 1024 } });

router.post('/parse-production', upload.single('file'), async (req, res) => {
    try {
        const result = parseProtectedStatementDemo();
        return res.json(result);
        } catch (err) {
console.error('Parse error', err);
return res.status(400).json({ success: false, error: 'Failed to parse statement' });
}
});

export default router;