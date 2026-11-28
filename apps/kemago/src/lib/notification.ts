import * as Notifications from "expo-notifications";

Notifications.setNotificationHandler({
	handleNotification: async () => ({
		shouldShowBanner: true,
		shouldShowList: true,
		shouldPlaySound: true,
		shouldSetBadge: true,
	}),
});

export async function sendNotification(title: string, body: string) {
	return Notifications.scheduleNotificationAsync({
		content: {
			title,
			body,
			sound: true,
		},
		trigger: null,
	});
}
