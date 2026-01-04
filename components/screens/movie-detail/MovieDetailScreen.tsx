import { useLocalSearchParams } from 'expo-router'
import { Text, View } from 'react-native'

export default function MovieDetailScreen() {
	const { id } = useLocalSearchParams<{ id: string }>()
	return (
		<View className="flex-1 items-center justify-center">
			<Text>MovieDetailScreen: {id}</Text>
		</View>
	)
}
