import axios from 'axios';
const api = axios.create({ baseURL: 'http://localhost:4000/api' });

export const getPosts = (hashtag) =>
  api.get('/posts', { params: hashtag ? { hashtag } : {} }).then(r => r.data);

export const createPost = (author, content) =>
  api.post('/posts', { author, content }).then(r => r.data);

export const likePost = (id) => api.post(`/posts/${id}/like`).then(r => r.data);
export const unlikePost = (id) => api.post(`/posts/${id}/unlike`).then(r => r.data);

export const getComments = (postId) =>
  api.get(`/posts/${postId}/comments`).then(r => r.data);
export const addComment = (postId, author, content) =>
  api.post(`/posts/${postId}/comments`, { author, content }).then(r => r.data);
export const patchComment = (postId, commentId, content) =>
  api.patch(`/posts/${postId}/comments/${commentId}`, { content }).then(r => r.data);
export const deleteComment = (postId, commentId) =>
  api.delete(`/posts/${postId}/comments/${commentId}`).then(r => r.data);

export const getTrending = (limit = 5) =>
  api.get('/analytics/trending', { params: { limit } }).then(r => r.data);
