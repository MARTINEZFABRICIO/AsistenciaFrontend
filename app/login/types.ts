export type LoginForm = {
	usuario: string;
	password: string;
};

export type LoginError = string | null;

export type LoginResponse = {
	message: string;
	token: string;
	user: {
		id: number;
		name: string;
		email: string;
		role: string;
	};
};

export const loginValorInicial: LoginForm = {
	usuario: "",
	password: ""
};