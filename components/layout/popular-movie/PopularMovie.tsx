import { posterPathImageMovie } from '@/api'
import { IMovie } from '@/types/movie.interface'
import { useRouter } from 'expo-router'
import {
	Dimensions,
	Image,
	ScrollView,
	Text,
	TouchableWithoutFeedback,
	View
} from 'react-native'

const { width, height } = Dimensions.get('window')

export default function PopularMovie({ popular }: { popular: IMovie[] }) {
	const route = useRouter()
	return (
		<View className="mt-4 mb-8 space-y-4">
			<Text className="text-xl text-green-400 font-bold">Popular Movies</Text>

			<ScrollView
				horizontal
				showsHorizontalScrollIndicator={false}
				className="px-2 py-4"
			>
				{popular.map(movie => (
					<TouchableWithoutFeedback
						key={movie.id}
						onPress={() =>
							route.navigate({
								pathname: '/movies/[id]',
								params: { id: movie.id }
							})
						}
					>
						<View
							key={movie.id}
							className="space-y-1 mr-4"
						>
							<Image
								source={{ uri: posterPathImageMovie(movie.poster_path) }}
								className="rounded-3xl shadow-sm shadow-white"
								style={{ width: width * 0.3, height: height * 0.2 }}
							/>
							<Text className="text-white text-sm mt-2">
								{movie.title.length > 12
									? movie.title.slice(0, 12) + '...'
									: movie.title}
							</Text>
						</View>
					</TouchableWithoutFeedback>
				))}
			</ScrollView>
		</View>
	)
}
