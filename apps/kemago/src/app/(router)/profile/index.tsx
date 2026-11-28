import { useRouter } from "expo-router";
import { useEffect } from "react";
import { ScrollView, Text } from "react-native";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";
import { authClient } from "@/lib/auth-client";
import { sendNotification } from "@/lib/notification";
const index = () => {
	const router = useRouter();
	useEffect(() => {
		const auth = async () => {
			const result = await authClient.getSession();
			if (result.error) {
				console.log("Auth Error:", result.error);

				await sendNotification("Kemago", "Authentication Error!");
				return;
			}
			if (!result.data) {
				router.replace("/login");
			}
		};

		auth();
	}, [router]);

	return (
		<ScrollView
			contentContainerStyle={{
				flex: 1,
				justifyContent: "center",
				alignItems: "center",
			}}
		>
			<Text>Profile</Text>
		</ScrollView>
	);
};

export default index;
