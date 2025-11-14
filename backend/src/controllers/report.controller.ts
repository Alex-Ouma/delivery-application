import dayjs from 'dayjs';
import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler.js';
import { reportService } from '../services/report.service.js';

export const getDailyReport = asyncHandler(async (req: Request, res: Response) => {
  const dateParam = req.query.date ? dayjs(String(req.query.date)) : dayjs();
  const report = await reportService.getDailyReport(dateParam);
  res.json({ data: report });
});

export const getWeeklyReport = asyncHandler(async (req: Request, res: Response) => {
  const dateParam = req.query.date ? dayjs(String(req.query.date)) : dayjs();
  const report = await reportService.getWeeklyReport(dateParam);
  res.json({ data: report });
});
