import { Stack } from "expo-router";
import { Text, View } from "react-native";
import { useMigrations } from "drizzle-orm/expo-sqlite/migrator";
import "react-native-reanimated";
import "../../global.css"
import { db } from "../db/client";
import migrations from "../../drizzle/migrations";
import { useDrizzleStudio } from 'expo-drizzle-studio-plugin';

export default function RootLayout() {
	const { success, error } = useMigrations(db, migrations);
	useDrizzleStudio(db.$client);

	if (error) {
		return (
			<View>
				<Text>Migration error: {error.message}</Text>
			</View>
		);
	}

	if (!success) {
		return (
			<View>
				<Text>Setting up database...</Text>
			</View>
		);
	}
	return (
		<View className={"flex-1"}>
			<Stack />
		</View>
	);
}