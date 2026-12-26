"use server"

// Libraries
import { GetTokenFunc } from "./getTokenFunc/getTokenFunc";
// Types
import { NewPasswordData } from "../(auth)/(ForgotPasswordStep)/NewPassword/page";
import { ResetPasswordData } from "../(auth)/(ForgotPasswordStep)/PasswordReset/page";
import { RegisterData } from "../_comp/DataRegister";
import { ChangePasswordType, EmailchangeType, UpdateProfileType } from "./typs";


// ================== Auth ==================

// EmailVerApi: send a verification code to the email
export default async function EmailVerApi(email: string) {
    const ResponseEmail = await fetch(`https://exam-app.elevate-bootcamp.cloud/api/auth/send-email-verification`, {
        method: "POST",
        body: JSON.stringify({ email: email }),
        headers: {
            'Content-Type': 'application/json'
        }
    })

    const payload = await ResponseEmail.json()
    console.log(ResponseEmail.status, payload);
    console.log(payload);

    if (!ResponseEmail.ok || payload.success === false) {
        throw new Error(payload.message);
    }

    return payload.message
}


// ConfirmEmail: check the code the user received
export async function ConfirmEmail(alldata: { email: string, code: string }) {
    try {
        const ResponseEmail = await fetch(`https://exam-app.elevate-bootcamp.cloud/api/auth/confirm-email-verification`, {
            method: "POST",
            body: JSON.stringify({
                email: alldata.email,
                code: alldata.code
            }),
            headers: {
                'Content-Type': 'application/json'
            }
        })

        const payload = await ResponseEmail.json()
        console.log(payload);

        if (!ResponseEmail.ok || payload.success === false) {
            throw new Error(payload.message);
        }

        return payload

    } catch (error) {
        throw error;
    }
}


// RegsData: create a new account
export async function RegsData(alldata: RegisterData) {
    const ResponseEmail = await fetch(`https://exam-app.elevate-bootcamp.cloud/api/auth/register`, {
        method: "POST",
        body: JSON.stringify(alldata),
        headers: {
            'Content-Type': 'application/json'
        }
    })

    const payload = await ResponseEmail.json()

    if (!ResponseEmail.ok || payload.success === false) {
        throw new Error(payload.message);
    }

    console.log(payload);
    console.log("REGISTER →", ResponseEmail.status, payload);
    return payload.message
}


// ================== Password ==================

// PasswordResetApi: send the reset link to the email
export async function PasswordResetApi(alldata: ResetPasswordData) {
    const ResponsePassword = await fetch(`https://exam-app.elevate-bootcamp.cloud/api/auth/forgot-password`, {
        method: "POST",
        body: JSON.stringify(alldata),
        headers: {
            'Content-Type': 'application/json'
        }
    })

    const payload = await ResponsePassword.json()

    if (!ResponsePassword.ok || payload.success === false) {
        throw new Error(payload.message);
    }

    console.log(payload);
    console.log("ResponsePassword →", ResponsePassword.status, payload);
    return payload
}


// NewpasswordApi: set the new password using the reset token
export async function NewpasswordApi(alldata: NewPasswordData) {
    const ResponsePassword = await fetch(`${process.env.API}/api/auth/reset-password`, {
        method: "POST",
        body: JSON.stringify(alldata),
        headers: {
            'Content-Type': 'application/json'
        }
    })

    const payload = await ResponsePassword.json()

    if (!ResponsePassword.ok || payload.success === false) {
        throw new Error(payload.message);
    }

    console.log(payload);
    console.log("ResponsePassword →", ResponsePassword.status, payload);
    return payload
}


// ================== User settings (need token) ==================

//UpdateProfile: update the user's info
export async function UpdateProfile(alldata:UpdateProfileType) {
    const tokenFunc = await GetTokenFunc()
    console.log("tokenFunc", tokenFunc);

    const ResponseUpdateProfile = await fetch(`${process.env.API}/api/users/profile`, {
        method: "PATCH",
        body: JSON.stringify(alldata),
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${tokenFunc}`,
        }
    })

    const payload = await ResponseUpdateProfile.json()

    if (!ResponseUpdateProfile.ok || payload.success === false) {
        throw new Error(payload.message);
    }

    console.log(payload);
    console.log("ResponseUpdateProfile →", ResponseUpdateProfile.status, payload);
    return payload
}


//passwordchangefucn: change the password
export async function passwordchangefucn(alldata: ChangePasswordType) {
    const tokenFunc = await GetTokenFunc()

    const ResponseUchangepassword = await fetch(`${process.env.API}/api/users/change-password`, {
        method: "POST",
        body: JSON.stringify(alldata),
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${tokenFunc}`,
        }
    })

    const payload = await ResponseUchangepassword.json()

    if (!ResponseUchangepassword.ok || payload.success === false) {
        throw new Error(payload.message);
    }

    console.log(payload);
    console.log("ResponseUchangepassword →", ResponseUchangepassword.status, payload);
    return payload
}


// Emailchangefucn: request an email change
export async function Emailchangefucn(alldata: EmailchangeType) {
    const tokenFunc = await GetTokenFunc()

    const ResponseUchangeEmail = await fetch(`${process.env.API}/api/users/email/request`, {
        method: "POST",
        body: JSON.stringify(alldata),
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${tokenFunc}`,
        }
    })

    const payload = await ResponseUchangeEmail.json()

    if (!ResponseUchangeEmail.ok || payload.success === false) {
        throw new Error(payload.message);
    }

    console.log(payload);
    console.log("ResponseUchangeEmail →", ResponseUchangeEmail.status, payload);
    return payload
}


// ================== Helpers ==================

// GetTokenFunc: read the access token from the session cookie
// GetTokenFunc: read the access token from the session cookie
// export async function GetTokenFunc() {
//     const cookis = await cookies()

//     // https uses the "__Secure-" name, localhost uses the normal one
//     const getToken =
//         cookis.get(`__Secure-next-auth.session-token`)?.value ??
//         cookis.get(`next-auth.session-token`)?.value

//     const AccessToken = await decode({
//         secret: process.env.NEXTAUTH_SECRET!,
//         token: getToken
//     })

//     return AccessToken?.token
// }