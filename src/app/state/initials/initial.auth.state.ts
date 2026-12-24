import { AuthResponse } from "../response/AuthResponse";

export const AuthInitialState: AuthResponse = {
    message: "",
    firstname: "",
    surname: "",
    token: "",
    uType: "",
    passport: ""
}

export const AuthRegInitialState: { message: string } = {
    message: ""
}