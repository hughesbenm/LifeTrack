import { useState } from "react";
import { Text, View, StyleSheet, Button, Pressable } from "react-native";

export default function Index() {
	const [cookbookClicked, setCookbookClicked] = useState<boolean>(false);
	const [pantryClicked, setPantryClicked] = useState<boolean>(false);

	return (
		<View style={styles.container}>
			{cookbookClicked && <View>
				<Button title={"Create"} />
				<Button title={"View"} />
				<Button title={"Cook"} />
			</View>}
			<Button title={"Cookbook"} onPress={() => setCookbookClicked(prev => !prev)} />
			<Button title={"Pantry"} onPress={() => setPantryClicked(prev => !prev)} />
			{pantryClicked && <View>
				<Pressable className={"test"} />
				<Button title={"View"} />
				<Button title={"Shop"} />
			</View>}
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		alignItems: "center",
		justifyContent: "center",
	},
});
