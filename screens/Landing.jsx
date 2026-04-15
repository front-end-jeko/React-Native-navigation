import React from 'react';
import { Text, StyleSheet, TouchableOpacity } from 'react-native';
import Animated, { interpolate, useAnimatedStyle } from 'react-native-reanimated';
import { useDrawerProgress } from '@react-navigation/drawer';
import { Entypo } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

/**
 * Landing screen
 *
 * Migration notes (SDK 48 → 55):
 * - Removed 'drawerAnimationStyle' prop — the animated style is now
 *   computed locally via useDrawerProgress() + useAnimatedStyle().
 *   This is the idiomatic Reanimated 3 + React Navigation 6 pattern.
 * - useDrawerProgress() returns a Reanimated SharedValue<number> that
 *   tracks the drawer open state (0 = closed, 1 = open).
 * - interpolate replaces the removed interpolateNode API from Reanimated 2.
 */
function Landing({ navigation }) {
	// SharedValue<number> provided by React Navigation's drawer navigator.
	// 0 when drawer is fully closed, 1 when fully open.
	const progress = useDrawerProgress();

	// Compute the animated style reactively on the UI thread —
	// no JS bridge overhead during the animation.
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

			<Text style={{ fontSize: 30 }}>Landing Screen</Text>
		</Animated.View>
	);
}

export default Landing;

const styles = StyleSheet.create({
	Width: {
		flex: 1,
		height: '100%',
		width: '100%',
	},
	Container: {
		flex: 1,
		alignItems: 'center',
		justifyContent: 'center',
		backgroundColor: '#fff',
	},
	BurgerMenu: {
		top: 50,
		left: 15,
		position: 'absolute',
		zIndex: 11,
	},
});
