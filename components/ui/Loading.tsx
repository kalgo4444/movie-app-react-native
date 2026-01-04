import { ActivityIndicator, Text, View } from 'react-native'

export default function Loading() {
	return (
		<View className="flex-1 bg-gray-900 items-center justify-center">
			<ActivityIndicator size={'large'} />
			<Text className="text-white text-2xl font-extrabold">Loading...</Text>
		</View>
	)
}
