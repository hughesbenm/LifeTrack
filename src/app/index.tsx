import { useState } from "react";
import { Text, View, Button, Pressable } from "react-native";
import { router } from "expo-router";

export default function Home() {
	const [cookbookClicked, setCookbookClicked] = useState<boolean>(false);
	const [pantryClicked, setPantryClicked] = useState<boolean>(false);

	return (
		<View className={"flex-1 justify-center"}>
			{cookbookClicked && <View>
				<Pressable>
					<Text>Create</Text>
				</Pressable>
				<Pressable onPress={() => { router.push("/recipes") }}>
					<Text>View</Text>
				</Pressable>
				<Pressable>
					<Text>Cook</Text>
				</Pressable>
			</View>}
			<Pressable
				className={"items-center justify-center"}
				onPress={() => setCookbookClicked(prev => !prev)}
			>
				<Text>Recipes</Text>
			</Pressable>
			<Pressable
				className={"items-center justify-center"}
				onPress={() => setPantryClicked(prev => !prev)}
			>
				<Text>Pantry</Text>
			</Pressable>
			{pantryClicked && <View>
				<Pressable>
					<Text>Shopping List</Text>
				</Pressable>
				<Pressable>
					<Text>View</Text>
				</Pressable>
				<Pressable>
					<Text>Shop</Text>
				</Pressable>
			</View>}
		</View>
	);
}