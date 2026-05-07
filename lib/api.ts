const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

type ApiOptions = {
	method?: string;
	body?: unknown;
	headers?: HeadersInit;
};

export async function apiFetch<T>(
	endpoint: string,
	options: ApiOptions = {}
): Promise<T> {
	const token =
		typeof window !== "undefined"
			? localStorage.getItem("token")
			: null;

	const response = await fetch(`${API_URL}${endpoint}`, {
		method: options.method || "GET",
		headers: {
			"Content-Type": "application/json",
			...(token ? { Authorization: `Bearer ${token}` } : {}),
			...(options.headers || {})
		},
		body: options.body ? JSON.stringify(options.body) : undefined
	});

	const data = await response.json().catch(() => null);

	if (!response.ok) {
		throw new Error(data?.message || `Error HTTP ${response.status}`);
	}

	return data as T;
}

export async function apiDownloadFile(
	endpoint: string,
	filename: string
) {
	const token =
		typeof window !== "undefined"
			? localStorage.getItem("token")
			: null;

	const response = await fetch(`${API_URL}${endpoint}`, {
		method: "GET",
		headers: {
			...(token ? { Authorization: `Bearer ${token}` } : {})
		}
	});

	if (!response.ok) {
		const data = await response.json().catch(() => null);
		throw new Error(data?.message || `Error HTTP ${response.status}`);
	}

	const blob = await response.blob();
	const url = window.URL.createObjectURL(blob);

	const link = document.createElement("a");
	link.href = url;
	link.download = filename;
	document.body.appendChild(link);
	link.click();
	link.remove();

	window.URL.revokeObjectURL(url);
}