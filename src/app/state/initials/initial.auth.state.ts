import { AuthResponse } from "../response/AuthResponse";

export const AuthInitialState: AuthResponse = {
    message: "",
    firstname: "",
    surname: "",
    token: "",
    uType: "",
    firstTimer: false,
    passport: ""
}

export const AuthRegInitialState: { message: string } = {
    message: ""
}