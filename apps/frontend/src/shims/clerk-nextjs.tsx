import type { ReactNode } from 'react';

const signedOut = {
	isLoaded: true,
	isSignedIn: false as const,
	userId: null,
	sessionId: null,
	orgId: null,
	user: null,
	session: null,
	getToken: async () => null,
};

export function ClerkProvider({ children }: { children?: ReactNode }) {
	return <>{children}</>;
}

export function useAuth() {
	return signedOut;
}

export function useUser() {
	return signedOut;
}

export function useSession() {
	return signedOut;
}

export function useClerk() {
	return {
		openSignIn: () => undefined,
		redirectToSignIn: () => undefined,
		redirectToSignUp: () => undefined,
	};
}

export function useReverification<T extends (...args: never[]) => unknown>(fn: T) {
	return fn;
}

export function SignInButton({ children }: { children?: ReactNode }) {
	return <>{children}</>;
}

export function SignOutButton({ children }: { children?: ReactNode }) {
	return <>{children}</>;
}

export function Show({
	when,
	children,
	fallback = null,
}: {
	when?: string;
	children?: ReactNode;
	fallback?: ReactNode;
}) {
	if (when === 'signed-in') return <>{fallback}</>;
	return <>{children}</>;
}

export function UserAvatar() {
	return null;
}

export function SignIn() {
	return null;
}

export function SignUp() {
	return null;
}
