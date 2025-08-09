import { NextResponse } from "next/server";
import books from "../db";

export async function GET() {
    return NextResponse.json(books)
}

export async function POST(request: Request) {
    const book = await request.json()
    books.push(book)

    return NextResponse.json(book)
}