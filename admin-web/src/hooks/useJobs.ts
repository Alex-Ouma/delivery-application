import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { jobsService, JobFilters } from '../services/jobs';

const JOBS_QUERY_KEY = ['jobs'];

export function useJobs(filters?: JobFilters) {
  return useQuery({
    queryKey: [...JOBS_QUERY_KEY, filters],
    queryFn: () => jobsService.list(filters),
  });
}

export function useUpdateJobStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ jobId, status }: { jobId: string; status: string }) =>
      jobsService.updateStatus(jobId, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: JOBS_QUERY_KEY });
    },
  });
}
