"use client";

import { useState, useEffect, useTransition, useRef } from 'react';
import { getPatientById, updatePatient, addResultFile } from '@/lib/data';
import type { Patient, ResultFile } from '@/lib/types';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { CalendarIcon, Loader2, Upload, File, Trash2, Download } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { ar } from 'date-fns/locale';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';


export default function PatientEditPage({ params }: { params: { id: string } }) {
    const [patient, setPatient] = useState<Patient | null | undefined>(undefined);
    const [isPending, startTransition] = useTransition();
    const [isSaving, setIsSaving] = useState(false);
    const [isUploading, setIsUploading] = useState(false);
    const { toast } = useToast();
    const [newFile, setNewFile] = useState<File | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        startTransition(async () => {
            const fetchedPatient = await getPatientById(params.id);
            setPatient(fetchedPatient);
        });
    }, [params.id]);

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!patient) return;
        setIsSaving(true);
        try {
            const updatedPatient = await updatePatient(patient.id, {
                name: patient.name,
                notes: patient.notes,
                availabilityDate: patient.availabilityDate,
            });
            setPatient(updatedPatient);
            toast({
                title: 'نجاح',
                description: 'تم تحديث تفاصيل المريض بنجاح.',
            });
        } catch (error) {
            toast({
                title: 'خطأ',
                description: 'فشل تحديث تفاصيل المريض.',
                variant: 'destructive',
            });
        }
        setIsSaving(false);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setNewFile(e.target.files[0]);
        } else {
            setNewFile(null);
        }
    };
    
    const handleAddFile = async () => {
        if (!newFile || !patient) return;
        setIsUploading(true);

        try {
            const updatedPatient = await addResultFile(patient.id, newFile);
            setPatient(updatedPatient);
            setNewFile(null); // Reset file state

            toast({
                title: "نجاح",
                description: "تم تحميل الملف بنجاح."
            });
             // Clear the file input visually after success
            if(fileInputRef.current) {
                fileInputRef.current.value = '';
            }
        } catch (error) {
             toast({
                title: "خطأ",
                description: "فشل تحميل الملف.",
                variant: "destructive"
            });
        }
        setIsUploading(false);
    };

    if (patient === undefined) {
        return <div className="flex justify-center items-center h-full"><Loader2 className="h-8 w-8 animate-spin" /></div>;
    }

    if (patient === null) {
        notFound();
    }

    return (
        <div className="grid gap-8 md:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle>تعديل المريض</CardTitle>
                    <CardDescription>تحديث تفاصيل المريض والملاحظات وتاريخ التوفر.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleUpdate} className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="name">اسم المريض</Label>
                            <Input id="name" value={patient.name} onChange={(e) => setPatient({ ...patient, name: e.target.value })} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="accessCode">رمز الوصول</Label>
                            <Input id="accessCode" value={patient.accessCode} readOnly disabled />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="notes">ملاحظات الطبيب</Label>
                            <Textarea id="notes" placeholder="أضف ملاحظات سريرية هنا..." value={patient.notes || ''} onChange={(e) => setPatient({ ...patient, notes: e.target.value })} />
                        </div>
                        <div className="space-y-2">
                            <Label>تاريخ توفر النتيجة</Label>
                             <Popover>
                                <PopoverTrigger asChild>
                                    <Button variant={"outline"} className={cn("w-full justify-start text-left font-normal", !patient.availabilityDate && "text-muted-foreground")}>
                                    <CalendarIcon className="ml-2 h-4 w-4" />
                                    {patient.availabilityDate ? format(new Date(patient.availabilityDate), "PPP", { locale: ar }) : <span>اختر تاريخًا</span>}
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0">
                                    <Calendar mode="single" selected={new Date(patient.availabilityDate)} onSelect={(date) => date && setPatient({...patient, availabilityDate: date})} initialFocus locale={ar} />
                                </PopoverContent>
                            </Popover>
                        </div>
                        <Button type="submit" disabled={isSaving}>
                            {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            حفظ التغييرات
                        </Button>
                    </form>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>ملفات النتائج</CardTitle>
                    <CardDescription>إدارة ملفات نتائج المريض.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-2">
                       <Label htmlFor="resultFile">إضافة ملف جديد</Label>
                       <div className="flex gap-2">
                          <Input id="resultFile" type="file" ref={fileInputRef} onChange={handleFileChange} />
                          <Button onClick={handleAddFile} disabled={!newFile || isUploading} size="icon">
                              {isUploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
                          </Button>
                       </div>
                    </div>
                     <div className="rounded-md border">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead><File className="inline-block h-4 w-4 mr-2" />اسم الملف</TableHead>
                                    <TableHead>تاريخ الرفع</TableHead>
                                    <TableHead className="text-right">الإجراءات</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {patient.files && patient.files.length > 0 ? (
                                    patient.files.map(file => (
                                        <TableRow key={file.id}>
                                            <TableCell className="font-medium">{file.name}</TableCell>
                                            <TableCell>{format(new Date(file.uploadedAt), "PPP", { locale: ar })}</TableCell>
                                            <TableCell className="text-right">
                                                <Button variant="ghost" size="icon" asChild>
                                                    <a href={file.url} target="_blank" rel="noopener noreferrer">
                                                        <Download className="h-4 w-4" />
                                                    </a>
                                                </Button>
                                                <Button variant="ghost" size="icon" disabled>
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={3} className="text-center h-24">لا توجد ملفات.</TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
