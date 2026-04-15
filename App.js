import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import {
	useFonts,
	OpenSans_400Regular,
	OpenSans_800ExtraBold,
} from '@expo-google-fonts/open-sans';

import CustomDrawer from './navigation/CustomDrawer';

const Stack = createStackNavigator();

/**
 * App root
 *
 * Migration notes (SDK 48 → 55):
 * - GestureHandlerRootView is now required as the outermost wrapper when
 *   using react-native-gesture-handler ≥ 2.0 with the New Architecture.
 *   It must wrap the entire app — placing it only around individual
 *   gesture-enabled components is insufficient.
 * - headerTitle: null is no longer valid in React Navigation v6 — a null
 *   title causes a type warning. Replaced with headerShown: false which
 *   hides the header entirely (the intended behaviour here).
 * - The unused 'navigation' prop on the App component has been removed;
 *   the root component is never given a navigation prop by React Navigation.
 */
export default function App() {
	const [fontsLoaded] = useFonts({
		OpenSans_400Regular,
		OpenSans_800ExtraBold,
	});

	if (!fontsLoaded) {
		return null;
	}

	return (
		<GestureHandlerRootView style={{ flex: 1 }}>
			<NavigationContainer>
				<Stack.Navigator
					initialRouteName='Landing'
					screenOptions={{
						headerShown: false,
					}}
				>
					<Stack.Screen name='Landing' component={CustomDrawer} />
				</Stack.Navigator>
			</NavigationContainer>
		</GestureHandlerRootView>
	);
}
