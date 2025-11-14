import { useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { reportsService } from '../services/reports';

export function useDailyReport(date: string) {
  return useQuery({
    queryKey: ['reports', 'daily', date],
    queryFn: () => reportsService.getDaily(date),
  });
}

export function useWeeklyReport(date: string) {
  return useQuery({
    queryKey: ['reports', 'weekly', date],
    queryFn: () => reportsService.getWeekly(date),
  });
}

export function useTodayISO() {
  return dayjs().toISOString();
}
