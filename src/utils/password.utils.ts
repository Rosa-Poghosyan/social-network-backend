import bcrypt from "bcrypt";

export const comparePassword = async (passwordExpected: string, passwordActual: string) => {
    return await bcrypt.compare(passwordExpected, passwordActual);
}

export const hashPassword = async (password: string, saltRounds: number = 10) => {
    return await bcrypt.hash(password, saltRounds);
}