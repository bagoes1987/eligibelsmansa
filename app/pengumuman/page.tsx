import { getSeconds } from '@/lib/auth';
import { redirect } from 'next/navigation';
import AnnouncementClient from './client';

export default async function AnnouncementPage() {
    const student = await getSeconds();
    if (!student) redirect('/');

    return <AnnouncementClient student={student} />;
}
