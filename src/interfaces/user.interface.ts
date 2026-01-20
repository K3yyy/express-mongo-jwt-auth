import { Document, Types } from 'mongoose';

export interface IUser {
    email: string;
    password: string;
    fullName?: string;
    isEmailVerified: boolean;
    createdAt: Date;
    updatedAt: Date;
    comparePassword(candidatePassword: string): Promise<boolean>;
}

export interface IUserDocument extends IUser, Document<Types.ObjectId> {}