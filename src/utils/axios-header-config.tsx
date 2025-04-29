"use server"
import { cookies } from "next/headers";
// interface Cookie {
//     name: string;
//     value: string;
// }

export const getConfig = async () => {
    const cookieStore = cookies();
    const tokenName = process.env.NEXT_PUBLIC_SUPABASE_TOKEN_AUTH;
    const RawToken = tokenName ? (await cookieStore).get(tokenName)?.value : undefined;
    let decodedToken = "";
    let token = ""
    let token_type = ""
    if (RawToken) {
        const tokenWithoutPrefix = RawToken.replace("base64-", "");
        try {
            decodedToken = Buffer.from(tokenWithoutPrefix, 'base64').toString('utf-8'); // Decode the base64 token using Buffer
            const parsedToken = JSON.parse(decodedToken); // Parse the JSON string
            token = parsedToken.access_token;
            token_type = parsedToken.token_type;
        } catch (error) {
            console.error("Failed to decode token:", error);
        }
    } else {
        // console.log("Token not found");
    }
    // console.log(token_type+" "+token)

    const config = {
        headers: {
            Authorization: token ? `${token_type} ${token}` : "",
        },
    };
    return config;
};