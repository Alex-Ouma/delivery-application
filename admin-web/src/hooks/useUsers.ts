import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { usersService } from '../services/users';

const USERS_QUERY_KEY = ['users'];

export function useUsers() {
  return useQuery({ queryKey: USERS_QUERY_KEY, queryFn: () => usersService.list() });
}

export function useRegisterRider() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: usersService.register,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: USERS_QUERY_KEY });
    },
  });
}

export function useDeactivateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (userId: string) => usersService.deactivate(userId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: USERS_QUERY_KEY });
    },
  });
}
