import { apiClient } from "@/lib/api-client";

type Post = {
	content: string;
};

export default async function CreatePost({ content }: Post) {
	apiClient("/posts", {
		method: "POST",
		body: JSON.stringify({
			content: content,
		}),
	});
}
