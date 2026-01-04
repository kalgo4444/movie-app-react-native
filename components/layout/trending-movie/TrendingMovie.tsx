import MovieCard from '@/components/ui/movie-card/MovieCard'
import { IMovie } from '@/types/movie.interface'
import { Dimensions, Text, View } from 'react-native'
import Carousel from 'react-native-reanimated-carousel'

const width = Dimensions.get('window').width

export default function TrendingMovie({ trending }: { trending: IMovie[] }) {
	return (
		<View>
			<Text className="text-white text-2xl text-center font-bold">
				Trending Movies
			</Text>
			<View>
				<Carousel
					width={width}
					height={530}
					autoPlay
					scrollAnimationDuration={1000}
					data={trending}
					renderItem={({ item }) => <MovieCard movie={item} />}
				/>
			</View>
		</View>
	)
}
