import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Animated, { interpolate, useAnimatedStyle } from 'react-native-reanimated';
import { useDrawerProgress } from '@react-navigation/drawer';
import { Entypo } from '@expo/vector-icons';

/**
 * Service screen
 *
 * Migration notes (SDK 48 → 55):
 * - Same changes as Landing.jsx — see that file for full details.
 * - Removed 'drawerAnimationStyle' prop in favour of useDrawerProgress().
 */
function Services({ navigation }) {
	// SharedValue<number>: 0 = drawer closed, 1 = drawer fully open
	const progress = useDrawerProgress();

	const animatedStyle = useAnimatedStyle(() => ({
		borderRadius: interpolate(progress.value, [0, 1], [0, 26]),
		transform: [
			{ scale: interpolate(progress.value, [0, 1], [1, 0.8]) },
		],
	}));

	return (
		<Animated.View style={[styles.Container, animatedStyle]}>
			<TouchableOpacity
				style={styles.BurgerMenu}
				onPress={() => navigation.toggleDrawer()}
			>
				<Entypo name='menu' size={34} color='#0D0D19' />
			</TouchableOpacity>

			<Text style={{ fontSize: 30 }}>Our Services</Text>
		</Animated.View>
	);
}

export default Services;

const styles = StyleSheet.create({
	Container: {
		flex: 1,
		alignItems: 'center',
		justifyContent: 'center',
		backgroundColor: 'white',
	},
	BurgerMenu: {
		top: 50,
		left: 15,
		position: 'absolute',
	},
});
