import MovieDetailScreen from '@/components/screens/movie-detail/MovieDetailScreen'
import { useLocalSearchParams } from 'expo-router'
import React from 'react'

export default function MovieDetail() {
	const { id } = useLocalSearchParams<{ id: string }>()
	return <MovieDetailScreen id={id} />
}
