import axios from 'axios';
import { type Movie } from '../types/movie';

export interface MoviesResponse {
  results: Movie[];
  total_pages: number;
  total_results: number;
  page: number;
}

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
