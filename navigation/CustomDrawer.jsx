import React from 'react';
import { View, StyleSheet } from 'react-native';
import { createDrawerNavigator } from '@react-navigation/drawer';

import Service from '../screens/Service';
import Landing from '../screens/Landing';
import CustomDrawerContent from './CustomDrawerContent';

const Drawer = createDrawerNavigator();

/**
 * CustomDrawer
 *
 * Provides the slide-in drawer navigator with a custom slide + scale
 * animation on the screen content.
 *
 * Migration notes (SDK 48 → 55):
 * - React Navigation v5 top-level props (drawerType, overlayColor,
 *   drawerStyle, sceneContainerStyle) are all now nested inside
 *   screenOptions in v6.
 * - sceneContainerStyle was renamed to sceneStyle in v6.
 * - The old Reanimated v2 pattern (new Animated.Value + interpolateNode)
 *   was removed in Reanimated v3. The animated style is now computed
 *   inside each screen via the useDrawerProgress() hook, which gives
 *   direct access to the drawer's SharedValue — eliminating the
 *   setTimeout + prop-drilling anti-pattern entirely.
 */
const CustomDrawer = () => {
	return (
		<View style={styles.CustomDrawerContainer}>
			<Drawer.Navigator
				initialRouteName='Landing'
				screenOptions={{
					// 'slide' makes the screen content move with the drawer
					drawerType: 'slide',
					overlayColor: 'transparent',
					drawerStyle: {
						flex: 1,
						width: '65%',
						height: '100%',
						backgroundColor: 'transparent',
						paddingRight: 20,
					},
					// Renamed from sceneContainerStyle in React Navigation v5
					sceneStyle: {
						backgroundColor: 'transparent',
					},
					headerShown: false,
				}}
				drawerContent={(props) => (
					<CustomDrawerContent navigation={props.navigation} />
				)}
			>
				<Drawer.Screen name='Landing' component={Landing} />
				<Drawer.Screen name='Service' component={Service} />
			</Drawer.Navigator>
		</View>
	);
};

export default CustomDrawer;

const styles = StyleSheet.create({
	CustomDrawerContainer: {
		flex: 1,
		backgroundColor: '#1e1c1c',
	},
});
