import { FetchMovie } from '@/api'
import Loading from '@/components/ui/Loading'
import { IMovieDetail } from '@/types/movie.interface'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { useEffect, useState } from 'react'
import { ScrollView, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function MovieDetailScreen() {
	const { id } = useLocalSearchParams<{ id: string }>()
	const [isLiked, setIsLiked] = useState<boolean>(false)
	const route = useRouter()

	const [movieDetail, setMovieDetail] = useState<IMovieDetail | null>(null)
	const [isLoading, setIsLoading] = useState<boolean>(true)

	const getMovieDetail = async () => {
		const data = await FetchMovie.fetchMovieDetail(id)
		setMovieDetail(data)
	}

	useEffect(() => {
		const getData = () => {
			getMovieDetail()
			setIsLoading(false)
		}
		getData()
	}, [])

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
			</View>
		</ScrollView>
	)
}
