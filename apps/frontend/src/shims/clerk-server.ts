const signedOut = {
	userId: null,
	sessionId: null,
	orgId: null,
	getToken: async () => null,
};

export async function auth() {
	return signedOut;
}

export async function currentUser() {
	return null;
}

export function clerkMiddleware(handler?: (...args: unknown[]) => unknown) {
	return (req: unknown, event: unknown) => {
		if (typeof handler !== 'function') return undefined;
		return handler(async () => signedOut, req, event);
	};
}
