import useAsync from './useAsync'
import { apiGet } from '../utils/api'

export const useProjects = () => useAsync(() => apiGet('/projects'), [])
export const useFeaturedProjects = () => useAsync(() => apiGet('/projects/featured'), [])
export const useProject = (slug) => useAsync(() => apiGet(`/projects/${encodeURIComponent(slug)}`), [slug])
