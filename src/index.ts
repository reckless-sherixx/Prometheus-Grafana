import express from 'express';
import client from 'prom-client';
import { metricsMiddleware } from './metrics/index.js';

const app = express();

app.use(express.json());
app.use(metricsMiddleware);

app.get('/', (req, res) => {
    const user = {
        name: 'Vidyansh',
        age: 20
    }
    res.json({
        name: 'Vidyansh'
    })
})

app.post('/user', (req, res) => {
    res.json({
        name: "Vidyansh"
    })
})


app.get("/metrics", async (req, res) => {
    const metrics = await client.register.metrics();
    res.set('Content-Type', client.register.contentType);
    res.end(metrics);
})
app.listen(3000)