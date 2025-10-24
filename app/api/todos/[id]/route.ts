import { NextResponse } from 'next/server';
import { TodoInput } from '@/types';

export async function PUT(
    request: Request,
    { params }: { params: { id: string } }
) {
    const id = params.id;
    const body: TodoInput = await request.json();
    
    const todoIndex = todos.findIndex(todo => todo.id === id);
    if (todoIndex === -1) {
        return NextResponse.json({ error: 'Todo not found' }, { status: 404 });
    }
    
    todos[todoIndex] = { ...todos[todoIndex], ...body };
    return NextResponse.json(todos[todoIndex]);
}

export async function DELETE(
    _request: Request,
    { params }: { params: { id: string } }
) {
    const id = params.id;
    const todoIndex = todos.findIndex(todo => todo.id === id);
    
    if (todoIndex === -1) {
        return NextResponse.json({ error: 'Todo not found' }, { status: 404 });
    }
    
    todos = todos.filter(todo => todo.id !== id);
    return new NextResponse(null, { status: 204 });
}