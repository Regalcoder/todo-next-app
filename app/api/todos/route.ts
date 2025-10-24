import { NextResponse } from 'next/server';
import { Todo, TodoInput } from '@/types';

let todos: Todo[] = [];

export async function GET() {
    return NextResponse.json(todos);
}

export async function POST(request: Request) {
    const body: TodoInput = await request.json();
    
    const newTodo: Todo = {
        id: `${Date.now()}-${Math.floor(Math.random() * 1e6)}`,
        title: body.title,
        completed: false,
        createdAt: new Date().toISOString()
    };
    
    todos.push(newTodo);
    return NextResponse.json(newTodo, { status: 201 });
}