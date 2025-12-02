// app/api/qr/route.ts
import { NextResponse } from 'next/server';
import { collection, addDoc, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../../../lib/firebase';
import type { QRItem } from '../../../types/qr';

// Note: This file is a server route (App Router). For production, prefer Firebase Admin for secure server writes.

export async function GET() {
  try {
    const col = collection(db, 'qritems');
    const q = query(col, orderBy('createdAt', 'desc'));
    const snap = await getDocs(q);
    const items: QRItem[] = snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) }));
    return NextResponse.json(items);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'server error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body?.title || !body?.payload) {
      return NextResponse.json({ error: 'title and payload required' }, { status: 400 });
    }
    const col = collection(db, 'qritems');
    const docRef = await addDoc(col, {
      title: body.title,
      payload: body.payload,
      tags: body.tags || [],
      createdAt: new Date().toISOString()
    });
    return NextResponse.json({ id: docRef.id }, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'server error' }, { status: 500 });
  }
}
