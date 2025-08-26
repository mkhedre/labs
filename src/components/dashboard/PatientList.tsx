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

export async function PatientList() {
  const patients = await getPatients();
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
            </TableRow>
          </TableHeader>
          <TableBody>
            {patients.map((patient) => (
              <TableRow key={patient.id}>
                <TableCell className="font-medium">{patient.name}</TableCell>
                <TableCell>{patient.accessCode}</TableCell>
                <TableCell>
                  {now >= patient.availabilityDate ? (
                    <Badge variant="success">جاهز</Badge>
                  ) : (
                    <Badge variant="secondary">قيد الانتظار</Badge>
                  )}
                </TableCell>
                <TableCell>{format(patient.availabilityDate, 'PPP p', { locale: ar })}</TableCell>
              </TableRow>
            ))}
             {patients.length === 0 && (
                <TableRow>
                    <TableCell colSpan={4} className="text-center h-24">لم يتم العثور على مرضى.</TableCell>
                </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
