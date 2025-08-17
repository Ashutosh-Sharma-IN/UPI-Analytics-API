import express from 'express';
import cors from 'cors';
import pdfRoutes from './routes/pdf';

const app = express();
const port = process.env.PORT || 5000;

const allowedOrigin = process.env.ALLOWED_ORIGIN || '*';

app.use(cors({
origin: allowedOrigin,
credentials: false,
methods: ['GET', 'POST', 'OPTIONS'],
allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json({ limit: '25mb' }));

app.get('/health', (_req, res) => {
res.status(200).json({ ok: true, ts: new Date().toISOString() });
});

app.use('/api/pdf', pdfRoutes);

app.use((_req, res) => {
res.status(404).json({ error: 'Not found' });
});

app.listen(port),() =>{
console.log('API listening on port ' + port);

}