import { API_KAY } from '@/const'
import axios from 'axios'

export const apiRequest = async (endpoint: string, params?: any) => {
	const option = {
		method: 'GET',
		url: endpoint,
		headers: {
			Authorization: `Bearer ${API_KAY}`
		},
		params: params ? params : {}
	}

	try {
		const { data } = await axios.request(option)
		return data
	} catch (error) {
		console.log('err', error)
		return error
	}
}
