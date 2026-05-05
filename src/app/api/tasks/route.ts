import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(req: Request) {
  try {
    const userId = req.headers.get('x-user-id');
    const role = req.headers.get('x-user-role');
    const { searchParams } = new URL(req.url);
    const projectId = searchParams.get('projectId');

    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const whereClause: any = {};
    if (projectId) whereClause.projectId = projectId;

    if (role !== 'ADMIN') {
      whereClause.OR = [
        { project: { members: { some: { userId } } } },
        { assignedToId: userId }
      ];
    }

    const tasks = await prisma.task.findMany({
      where: whereClause,
      include: { assignedTo: true, project: true },
    });

    return NextResponse.json(tasks);
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const role = req.headers.get('x-user-role');

    if (role !== 'ADMIN') {
      return NextResponse.json({ error: 'Forbidden. Admins only.' }, { status: 403 });
    }

    const { title, description, dueDate, projectId, assignedToId } = await req.json();

    const task = await prisma.task.create({
      data: {
        title,
        description,
        dueDate: dueDate ? new Date(dueDate) : null,
        projectId,
        assignedToId,
      },
      include: { assignedTo: true, project: true }
    });

    return NextResponse.json(task, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
