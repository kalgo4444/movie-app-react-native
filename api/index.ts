import { apiRequest } from './axios'

export const BASE_URL: string = 'https://api.themoviedb.org/3'
export const IMAGE_BASE_URL: string = 'https://image.tmdb.org/t/p'

export const API_URL = {
	discover: `${BASE_URL}/discover/movie`,
	trending: `${BASE_URL}/trending/movie/day`,
	upcoming: `${BASE_URL}/movie/upcoming`,
	top_rated: `${BASE_URL}/movie/top_rated`,
	popular: `${BASE_URL}/movie/popular`,
	movie_detail: `${BASE_URL}/movie/<id>`,
	movie_credits: `${BASE_URL}/movie/<id>/credits`,
	movie_similar: `${BASE_URL}/movie/<id>/similar`
}

class FetchingMovie {
	fetchDiscoveryMovie() {
		return apiRequest(API_URL.discover)
	}

	fetchTrendingMovie() {
		return apiRequest(API_URL.trending)
	}

	fetchUpComingMovie() {
		return apiRequest(API_URL.upcoming)
	}

	fetchTopRatedMovie() {
		return apiRequest(API_URL.top_rated)
	}

	fetchPopularMovie() {
		return apiRequest(API_URL.popular)
	}

	fetchMovieDetail(id: string) {
		return apiRequest(API_URL.movie_detail.replace('<id>', id))
	}

	fetchMovieCredits(id: string) {
		return apiRequest(API_URL.movie_credits.replace('<id>', id))
	}

	fetchSimilarMovies(id: string) {
		return apiRequest(API_URL.movie_similar.replace('<id>', id))
	}
}

export const FetchMovie = new FetchingMovie()

export function posterPathImageMovie(image_id: string | null, width?: number) {
	return `${IMAGE_BASE_URL}/w${width ? width : 500}` + image_id
}

export function backdropPathImageMovie(image_id: string, width?: number) {
	return `${IMAGE_BASE_URL}/w${width ? width : 500}` + image_id
}
