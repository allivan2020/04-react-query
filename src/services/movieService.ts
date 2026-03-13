import axios from 'axios';
import { type MoviesResponse } from '../types/movie';

const API = axios.create({
  baseURL: 'https://api.themoviedb.org/3/',
  headers: {
    Accept: 'application/json',
    Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN?.trim()}`,
  },
});

export const fetchMovies = async (
  query: string,
  page: number,
): Promise<MoviesResponse> => {
  const response = await API.get<MoviesResponse>('search/movie', {
    params: {
      query,
      page,
      language: 'en-US',
      include_adult: false,
    },
  });
  return response.data;
};
