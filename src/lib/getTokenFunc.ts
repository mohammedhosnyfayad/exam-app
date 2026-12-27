"use server";

import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";

// GetTokenFunc: read the access token from the session cookie
export async function GetTokenFunc() {
    const cookis = await cookies()

    // https uses the "__Secure-" name, localhost uses the normal one
    const getToken =
        cookis.get(`__Secure-next-auth.session-token`)?.value ??
        cookis.get(`next-auth.session-token`)?.value

    const AccessToken = await decode({
        secret: process.env.NEXTAUTH_SECRET!,
        token: getToken
    })

    return AccessToken?.token
}
