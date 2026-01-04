import { posterPathImageMovie } from '@/api'
import { IMovie } from '@/types/movie.interface'
import React from 'react'
import { Dimensions, Image, Text, View } from 'react-native'

const { width, height } = Dimensions.get('window')

export default function MovieCard({ movie }: { movie: IMovie }) {
	return (
		<View className="p-4">
			<Image
				source={{ uri: posterPathImageMovie(movie.poster_path, 200) }}
				width={width * 0.8}
				height={height / 2}
				className="block mx-auto rounded-2xl shadow-sm shadow-white"
			/>
			<View className="my-4">
				<Text className="text-white text-center text-2xl font-extrabold line-clamp-1">
					{movie.title}
				</Text>
				<View className="flex-row gap-x-4 justify-center">
					<Text className="text-white uppercase font-bold">
						{movie.original_language}
					</Text>
					<Text className="text-white font-bold">
						{movie.release_date.split('-')[0]}
					</Text>
				</View>
			</View>
		</View>
	)
}
