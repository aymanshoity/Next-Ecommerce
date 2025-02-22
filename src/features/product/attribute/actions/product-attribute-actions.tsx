import { NextResponse, NextRequest } from "next/server";
import axios from "axios";
import { cookies } from "next/headers";

const getConfig = async () => {
    const cookieStore = cookies();
    const djangoToken = (await cookieStore).get("auth_token")?.value; // Get token from cookies
    const config = {
        headers: {
            Authorization: djangoToken ? `Token ${djangoToken}` : "",
        },
    };
    return config;
};