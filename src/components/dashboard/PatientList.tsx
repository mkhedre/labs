import { getPatients } from '@/lib/data';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { ar } from 'date-fns/locale';
import { Button } from '../ui/button';
import { Pencil } from 'lucide-react';
import Link from 'next/link';
import { Patient } from '@/lib/types';

export async function PatientList() {
  const patients: Patient[] = await getPatients();
  const now = new Date();

  return (
    <Card>
      <CardHeader>
        <CardTitle>سجلات المرضى</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>اسم المريض</TableHead>
              <TableHead>رمز الوصول</TableHead>
              <TableHead>الحالة</TableHead>
              <TableHead>متوفر في</TableHead>
              <TableHead className="text-right">الإجراءات</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {patients.map((patient) => (
              <TableRow key={patient.id}>
                <TableCell className="font-medium">{patient.name}</TableCell>
                <TableCell>{patient.accessCode}</TableCell>
                <TableCell>
                  {now >= new Date(patient.availabilityDate) ? (
                    <Badge variant="success">جاهز</Badge>
                  ) : (
                    <Badge variant="secondary">قيد الانتظار</Badge>
                  )}
                </TableCell>
                <TableCell>{format(new Date(patient.availabilityDate), 'PPP p', { locale: ar })}</TableCell>
                <TableCell className="text-right">
                    <Button asChild variant="ghost" size="icon">
                        <Link href={`/dashboard/patient/${patient.id}`}>
                            <Pencil className="h-4 w-4" />
                            <span className="sr-only">تعديل</span>
                        </Link>
                    </Button>
                </TableCell>
              </TableRow>
            ))}
             {patients.length === 0 && (
                <TableRow>
                    <TableCell colSpan={5} className="text-center h-24">لم يتم العثور على مرضى.</TableCell>
                </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
