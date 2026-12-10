import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(request) {
    try {
        const { token } = await request.json();

        if (!token) {
            return NextResponse.json(
                { message: "Token is required" },
                { status: 400 }
            );
        }

        const cookieStore = await cookies();
    } catch (error) {
        return NextResponse.json(
            { message: "Error occurred while processing request" },
            { status: 500 }
        );
    }
}