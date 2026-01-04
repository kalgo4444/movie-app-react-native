import { MaterialCommunityIcons } from '@expo/vector-icons'
import { StatusBar } from 'expo-status-bar'
import React from 'react'
import { View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function TopMenu() {
	return (
		<SafeAreaView className="mt-2">
			<StatusBar style="light" />
			<View className="flex-row justify-between items-center mx-6">
				<MaterialCommunityIcons
					name="movie-filter"
					color={'white'}
					size={52}
				/>
				<MaterialCommunityIcons
					name="search-web"
					color={'white'}
					size={40}
				/>
			</View>
		</SafeAreaView>
	)
}
