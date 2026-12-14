import crypto from "crypto"

export const genAccNo = () => {
    const timestamp = Date.now().toString()
    const randomDigits = crypto.randomInt(0,1000).toString().padStart(3,'0');
    return timestamp+randomDigits
}