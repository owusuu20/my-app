import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';

const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req: Request, res: Response) => {
   res.send('Hello World');
});

app.get('/api/hello', (req, res) => {
   res.json({ message: 'HELLO FROM API ROUTE ✅' });
});

app.listen(port, () => {
   console.log(`server is running on http://localhost:${port}`);
});
