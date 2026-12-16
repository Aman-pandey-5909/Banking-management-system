import jwt, {SignOptions} from "jsonwebtoken"

interface tokenPayload {
    userId: string,
    name: string,
    email: string
}

export const generateToken = (data: tokenPayload, expiry: SignOptions['expiresIn'] = '2d') => {
    // console.log(data as string);
    return jwt.sign(data, process.env.JWT_SECRET!, {expiresIn: expiry})
}

export const verifyToken = (data: any) => {
    return jwt.verify(data, process.env.JWT_SECRET!)
}  