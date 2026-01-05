export interface IMovie {
	adult: boolean
	backdrop_path: string | null
	id: number
	title: string
	original_title: string
	overview: string
	poster_path: string | null
	media_type: 'movie'
	original_language: string
	genre_ids: number[]
	popularity: number
	release_date: string
	video: boolean
	vote_average: number
	vote_count: number
}

export interface IMovieDetail {
	adult: boolean
	backdrop_path: string | null
	belongs_to_collection: BelongsToCollection | null
	budget: number
	genres: Genre[]
	homepage: string | null
	id: number
	imdb_id: string | null
	origin_country: string[]
	original_language: string
	original_title: string
	overview: string
	popularity: number
	poster_path: string | null
	production_companies: ProductionCompany[]
	production_countries: ProductionCountry[]
	release_date: string
	revenue: number
	runtime: number | null
	spoken_languages: SpokenLanguage[]
	status: string
	tagline: string | null
	title: string
	video: boolean
	vote_average: number
	vote_count: number
}

export interface IMovieCredits {
	cast: Cast[]
	crew: Crew[]
	id: number
}

export interface Cast {
	adult: boolean
	cast_id: number
	character: string
	credit_id: string
	gender: number | null
	id: number
	known_for_department: string
	name: string
	order: number
	original_name: string
	popularity: number
	profile_path: string | null
}

export interface Crew {
	adult: boolean
	credit_id: string
	department: string
	gender: number | null
	id: number
	job: string
	known_for_department: string
	name: string
	original_name: string
	popularity: number
	profile_path: string | null
}

interface BelongsToCollection {
	id: number
	name: string
	poster_path: string | null
	backdrop_path: string | null
}

interface Genre {
	id: number
	name: string
}

interface ProductionCompany {
	id: number
	logo_path: string | null
	name: string
	origin_country: string
}

interface ProductionCountry {
	iso_3166_1: string
	name: string
}

interface SpokenLanguage {
	english_name: string
	iso_639_1: string
	name: string
}
