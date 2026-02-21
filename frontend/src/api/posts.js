import { apiFetch } from './client'

export function listPosts({ token }) {
  return apiFetch('/posts', { token })
}

export function getPost({ id, token }) {
  return apiFetch(`/posts/${id}`, { token })
}

export function createPost({ title, content, token }) {
  return apiFetch('/posts', { method: 'POST', body: { title, content }, token })
}

export function updatePost({ id, title, content, token }) {
  return apiFetch(`/posts/${id}`, { method: 'PUT', body: { title, content }, token })
}

export function deletePost({ id, token }) {
  return apiFetch(`/posts/${id}`, { method: 'DELETE', token })
}

