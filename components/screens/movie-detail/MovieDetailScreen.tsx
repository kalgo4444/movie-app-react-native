import { backdropPathImageMovie, FetchMovie } from '@/api'
import Loading from '@/components/ui/Loading'
import { IMovie, IMovieCredits, IMovieDetail } from '@/types/movie.interface'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { LinearGradient } from 'expo-linear-gradient'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { useEffect, useState } from 'react'
import {
	Dimensions,
	Image,
	ScrollView,
	Text,
	TouchableOpacity,
	View
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const { width, height } = Dimensions.get('window')

export default function MovieDetailScreen() {
	const { id } = useLocalSearchParams<{ id: string }>()
	const [isLiked, setIsLiked] = useState<boolean>(false)
	const route = useRouter()

	const [movieDetail, setMovieDetail] = useState<IMovieDetail | null>(null)
	const [movieCredits, setMovieCredits] = useState<IMovieCredits | null>(null)
	const [similarMovies, setSimilarMovies] = useState<IMovie[] | null>(null)
	const [isLoading, setIsLoading] = useState<boolean>(true)

	const getMovieDetail = async () => {
		const data = await FetchMovie.fetchMovieDetail(id)
		setMovieDetail(data)
	}

	const getMovieCredits = async () => {
		const data = await FetchMovie.fetchMovieCredits(id)
		setMovieCredits(data)
	}

	const getSimilarMovies = async () => {
		const data = await FetchMovie.fetchSimilarMovies(id)
		setSimilarMovies(data?.results)
	}

	useEffect(() => {
		const getData = () => {
			getMovieDetail()
			getMovieCredits()
			getSimilarMovies()
			setIsLoading(false)
		}
		getData()
	}, [id])

	if (isLoading) {
		return <Loading />
	}

	return (
		<ScrollView
			showsVerticalScrollIndicator={false}
			contentContainerClassName="flex-1 bg-gray-900"
		>
			<View>
				<SafeAreaView className="w-full absolute z-20 flex-row justify-between items-center px-4">
					<TouchableOpacity
						onPress={() => route.navigate({ pathname: '/(home)' })}
					>
						<MaterialCommunityIcons
							name="arrow-left-bold-circle-outline"
							color="white"
							size={54}
						/>
					</TouchableOpacity>
					<TouchableOpacity onPress={() => setIsLiked(p => !p)}>
						<MaterialCommunityIcons
							name="heart"
							color={isLiked ? 'red' : 'white'}
							size={36}
						/>
					</TouchableOpacity>
				</SafeAreaView>
				{isLoading ? (
					<Loading />
				) : (
					<View>
						<View>
							<Image
								source={{
									uri: backdropPathImageMovie(movieDetail?.backdrop_path || '')
								}}
								width={width}
								height={height / 2}
							/>
							<LinearGradient
								colors={[
									'transparent',
									'rgba(23,23,23, 0.8)',
									'rgba(23,23,23, 1)'
								]}
								style={{ width, height: height * 0.4 }}
								start={{ x: 0.5, y: 0 }}
								end={{ x: 0.5, y: 1 }}
								className="absolute bottom-0"
							/>
						</View>
						<View className="space-y-4">
							<Text className="text-white mt-4 text-center text-3xl font-bold tracking-wider">
								{movieDetail?.title}
							</Text>
							<Text className="text-neutral-400 text-center font-saimbold text-md mt-2">
								{movieDetail?.status} |{' '}
								{movieDetail?.release_date.split('-')[0]} |{' '}
								{movieDetail?.runtime} min
							</Text>
							<View className="mt-4 mx-4 flex-row justify-center gap-x-4">
								{movieDetail?.genres.map((ganre, id: number) => (
									<Text
										className="text-neutral-400 text-base font-saimbold text-center"
										key={id}
									>
										{ganre.name} {id + 1 !== movieDetail?.genres.length && ' |'}
									</Text>
								))}
							</View>

							<Text className="text-neutral-400 mt-4 mx-4">
								{movieDetail?.overview}
							</Text>
						</View>
					</View>
				)}
			</View>
		</ScrollView>
	)
}
