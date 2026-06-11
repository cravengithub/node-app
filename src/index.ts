import express, { Application, Request, Response } from 'express';
import path from 'path';
import mainRoutes from './routes/index';
import todoRoutes from './routes/todoRoutes';

const app: Application = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from public folder
app.use(express.static(path.join(__dirname, '../public')));

// Routes
app.use('/', mainRoutes);
app.use('/api/todos', todoRoutes);

// Serve index.html for root path
app.get('/app', (req: Request, res: Response) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
  console.log(`📝 To-do List App: http://localhost:${PORT}/app`);
});
