import { Request, Response } from 'express';

interface DataBody {
  name: string;
  email: string;
}

export const getHome = (req: Request, res: Response): void => {
  res.json({
    success: true,
    message: 'Welcome to Node.js + TypeScript App!',
    timestamp: new Date().toISOString()
  });
};

export const getHealth = (req: Request, res: Response): void => {
  res.json({
    status: 'OK',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
};

export const postData = (req: Request<{}, {}, DataBody>, res: Response): void => {
  const { name, email } = req.body;
  
  if (!name || !email) {
    res.status(400).json({
      success: false,
      message: 'Name and email are required'
    });
    return;
  }
  
  res.status(201).json({
    success: true,
    data: { name, email },
    message: 'Data received successfully'
  });
};
