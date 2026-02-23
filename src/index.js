import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import { json, urlencoded } from 'express';
import routes from './routes.js';

const app = express()

app.use(helmet());
app.use(compression());
app.use(cors());
app.use(json());
app.use(urlencoded({ extended: true }));
app.use(routes);



//Test routes
app.get('/', (req, res) => {
    res.status(200).json({
        status: 'Success',
        message: 'API is running'
    });
});

//404 Handler
app.use((_req, res)=>{
    res.status(404).json({
        status: 'error',
        message: 'Resource not found'
    });
});

//Global Error Handler
app.use((err, _req, res, _next) => {
  console.error("GLOBAL ERROR:", err); // log the error
  res.status(500).json({
    status: "error",
    message: err.message || "Internal server error"
  });
});

export default app;