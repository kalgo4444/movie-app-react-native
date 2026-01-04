import { FetchMovie } from '@/api'
import PopularMovie from '@/components/layout/popular-movie/PopularMovie'
import TopMenu from '@/components/layout/top-menu/TopMenu'
import TopRatedMovie from '@/components/layout/top-rated-movie/TopRatedMovie'
import TrendingMovie from '@/components/layout/trending-movie/TrendingMovie'
import UpComingMovie from '@/components/layout/upcoming-movie/UpComingMovie'
import Loading from '@/components/ui/Loading'
import { useEffect, useState } from 'react'
import { ScrollView, View } from 'react-native'

export default function HomeScreen() {
	const [trending, setTrending] = useState([])
	const [upcoming, setUpComing] = useState([])
	const [topRated, setTopRated] = useState([])
	const [popular, setPopular] = useState([])
	const [isLoading, setIsLoading] = useState(true)

	const getTrendingMovie = async () => {
		const data = await FetchMovie.fetchTrendingMovie()
		setTrending(data?.results)
	}

	const getUpComingMovie = async () => {
		const data = await FetchMovie.fetchUpComingMovie()
		setUpComing(data?.results)
	}

	const getTopRatedMovie = async () => {
		const data = await FetchMovie.fetchTopRatedMovie()
		setTopRated(data?.results)
	}

	const getPopularMovie = async () => {
		const data = await FetchMovie.fetchPopularMovie()
		setPopular(data?.results)
	}

	useEffect(() => {
		const getData = () => {
			getTrendingMovie()
			getUpComingMovie()
			getTopRatedMovie()
			getPopularMovie()
			setIsLoading(false)
		}

		getData()
	}, [])

	return (
		<View className="flex-1 bg-gray-900">
			<>
				<TopMenu />
			</>
			{isLoading ? (
				<Loading />
			) : (
				<ScrollView
					showsVerticalScrollIndicator={false}
					contentContainerClassName="px-2 py-4"
				>
					{trending.length > 0 && <TrendingMovie trending={trending} />}
					{upcoming.length > 0 && <UpComingMovie upcoming={upcoming} />}
					{topRated.length > 0 && <TopRatedMovie topRated={topRated} />}
					{popular.length > 0 && <PopularMovie popular={popular} />}
				</ScrollView>
			)}
		</View>
	)
}
