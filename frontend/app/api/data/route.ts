import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'data', 'data.json');

export async function GET() {
    try {
        if (!fs.existsSync(dataFilePath)) {
            return NextResponse.json({ error: 'Data file not found' }, { status: 404 });
        }
        const fileData = fs.readFileSync(dataFilePath, 'utf8');
        return NextResponse.json(JSON.parse(fileData));
    } catch (error) {
        console.error('Error reading data:', error);
        return NextResponse.json({ error: 'Failed to read data' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        
        // In a real app we would validate the structure here
        fs.writeFileSync(dataFilePath, JSON.stringify(body, null, 2), 'utf8');
        
        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Error writing data:', error);
        return NextResponse.json({ error: 'Failed to save data' }, { status: 500 });
    }
}
