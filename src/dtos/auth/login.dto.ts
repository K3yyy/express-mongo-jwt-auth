export interface LoginDto {
    email: string;
    password: string;
}

export interface LoginResponseDto {
    accessToken: string;
    user: {
        id: string;
        email: string;
        role: string;
        name?: string;
    };
}