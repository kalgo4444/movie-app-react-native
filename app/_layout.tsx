import { Stack } from 'expo-router'
import { View } from 'react-native'
import '../styles/globals.css'

export default function RootLayout() {
	return (
		<View className="flex-1">
			<Stack>
				<Stack.Screen
					name="(home)/index"
					options={{
						headerShown: false,
						title: 'Home',
						animation: 'none'
					}}
				/>
				<Stack.Screen
					name="movies/[id]"
					options={{
						headerShown: false,
						title: 'Movie Detail',
						animation: 'none'
					}}
				/>
			</Stack>
		</View>
	)
}
