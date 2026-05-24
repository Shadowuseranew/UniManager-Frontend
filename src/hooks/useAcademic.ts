import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { apiClient } from '@/lib/api-client'
import type { Faculty, Department, Subject, Group } from '@/types'

export const useFaculties = () => {
  return useQuery<Faculty[]>({
    queryKey: ['faculties'],
    queryFn: async () => {
      const { data } = await apiClient.get('/academic/faculties/')
      return data
    },
    staleTime: 1000 * 60 * 10,
  })
}

export const useCreateFaculty = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (payload: Partial<Faculty>) => apiClient.post('/academic/faculties/', payload),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['faculties'] }),
  })
}

export const useDeleteFaculty = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => apiClient.delete(`/academic/faculties/${id}/`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['faculties'] }),
  })
}

export const useDepartments = () => {
  return useQuery<Department[]>({
    queryKey: ['departments'],
    queryFn: async () => {
      const { data } = await apiClient.get('/academic/departments/')
      return data
    },
    staleTime: 1000 * 60 * 10,
  })
}

export const useCreateDepartment = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (payload: Partial<Department>) => apiClient.post('/academic/departments/', payload),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['departments'] }),
  })
}

export const useSubjects = () => {
  return useQuery<Subject[]>({
    queryKey: ['subjects'],
    queryFn: async () => {
      const { data } = await apiClient.get('/academic/subjects/')
      return data
    },
    staleTime: 1000 * 60 * 10,
  })
}

export const useCreateSubject = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (payload: Partial<Subject>) => apiClient.post('/academic/subjects/', payload),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['subjects'] }),
  })
}

export const useDeleteSubject = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => apiClient.delete(`/academic/subjects/${id}/`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['subjects'] }),
  })
}

export const useGroups = () => {
  return useQuery<Group[]>({
    queryKey: ['groups'],
    queryFn: async () => {
      const { data } = await apiClient.get('/academic/groups/')
      return data
    },
    staleTime: 1000 * 60 * 10,
  })
}

export const useCreateGroup = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (payload: Partial<Group>) => apiClient.post('/academic/groups/', payload),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['groups'] }),
  })
}

export const useDeleteGroup = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => apiClient.delete(`/academic/groups/${id}/`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['groups'] }),
  })
}

export const MOCK_FACULTIES: Faculty[] = [
  { id: 1, name: 'Engineering Faculty', code: 'ENG', departments: [{ id: 1, name: 'Computer Science', code: 'CS', faculty: 1 }] },
  { id: 2, name: 'Humanities Faculty', code: 'HUM', departments: [{ id: 2, name: 'English Linguistics', code: 'EL', faculty: 2 }] },
]

export const MOCK_DEPARTMENTS: Department[] = [
  { id: 1, name: 'Computer Science', code: 'CS', faculty: 1 },
  { id: 2, name: 'English Linguistics', code: 'EL', faculty: 2 },
  { id: 3, name: 'Applied Mathematics', code: 'AM', faculty: 1 },
]

export const MOCK_GROUPS: Group[] = [
  { id: 1, name: 'SE-2024', department: 1, semester: 1, year_of_study: 1 },
  { id: 2, name: 'CS-2024', department: 1, semester: 1, year_of_study: 1 },
  { id: 3, name: 'AI-2024', department: 1, semester: 1, year_of_study: 1 },
]

export const MOCK_SUBJECTS: Subject[] = [
  { id: 1, name: 'Mathematics', code: 'MATH101', department: 1 },
  { id: 2, name: 'Physics', code: 'PHY101', department: 1 },
  { id: 3, name: 'English', code: 'ENG101', department: 2 },
  { id: 4, name: 'Programming', code: 'CS101', department: 1 },
  { id: 5, name: 'Database Systems', code: 'DB101', department: 1 },
]
