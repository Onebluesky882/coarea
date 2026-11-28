export type User = {
	id: string;
	name: string;
	email: string;
	emailVerified: boolean;
	image: string | null;
	createdAt: Date;
	updatedAt: Date;
};

export type Session = {
	id: string;
	token: string;
	userId: string;
	ipAddress: string;
	userAgent: string;
	createdAt: Date;
	updatedAt: Date;
	expiresAt: Date;
};

export type AuthResponse = {
	session: Session;
	user: User;
};
