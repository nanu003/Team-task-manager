import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(req: Request) {
  try {
    const userId = req.headers.get('x-user-id');
    const role = req.headers.get('x-user-role');

    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    let projects;
    if (role === 'ADMIN') {
      projects = await prisma.project.findMany({
        include: { members: { include: { user: true } }, tasks: true },
      });
    } else {
      projects = await prisma.project.findMany({
        where: {
          OR: [
            { members: { some: { userId } } },
            { tasks: { some: { assignedToId: userId } } }
          ]
        },
        include: { members: { include: { user: true } }, tasks: true },
      });
    }

    return NextResponse.json(projects);
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const role = req.headers.get('x-user-role');
    const userId = req.headers.get('x-user-id');

    if (role !== 'ADMIN') {
      return NextResponse.json({ error: 'Forbidden. Admins only.' }, { status: 403 });
    }

    const { name, description } = await req.json();

    const project = await prisma.project.create({
      data: {
        name,
        description,
        members: {
          create: {
            userId: userId!,
            role: 'ADMIN',
          },
        },
      },
    });

    return NextResponse.json(project, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
