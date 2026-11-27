import { OAuth2Client } from "google-auth-library";
import dotenv from "dotenv";
dotenv.config();

const GOOGLE_CLIENT_ID = process.env.CLIENT_ID || "";

const client = new OAuth2Client(GOOGLE_CLIENT_ID);

export interface GoogleUserPayload {
    sub: string;
    email: string;
    email_verified: boolean;
    name: string;
    picture: string;
};

export async function verifyGoogleIdToken(idToken: string): Promise<GoogleUserPayload> {
    console.log("BACKEND GOOGLE_CLIENT_ID >>>", GOOGLE_CLIENT_ID);
    const ticket = await client.verifyIdToken({
        idToken,
        audience: GOOGLE_CLIENT_ID
    });

    const payload = ticket.getPayload();

    console.log("PAYLOAD>>> ", payload);
    if (!payload) {
        throw new Error("No Payload in Google Token");
    }

    return payload as GoogleUserPayload;
};