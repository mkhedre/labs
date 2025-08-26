import { AddPatientForm } from '@/components/dashboard/AddPatientForm';
import { PatientList } from '@/components/dashboard/PatientList';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardHeader, CardContent } from '@/components/ui/card';

function PatientListSkeleton() {
    return (
        <Card>
            <CardHeader>
                <Skeleton className="h-8 w-1/4" />
            </CardHeader>
            <CardContent>
                <Skeleton className="h-40 w-full" />
            </CardContent>
        </Card>
    )
}

export default function DashboardPage() {
    return (
        <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-1">
                <AddPatientForm />
            </div>
            <div className="lg:col-span-2">
                <Suspense fallback={<PatientListSkeleton />}>
                    <PatientList />
                </Suspense>
            </div>
        </div>
    );
}
