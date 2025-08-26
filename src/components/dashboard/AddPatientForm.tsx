"use client";

import { useFormState, useFormStatus } from 'react-dom';
import { useState, useEffect, useRef } from 'react';
import { createPatientAction, handleGenerateCode } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { CalendarIcon, Loader2, Sparkles } from 'lucide-react';
import { format } from 'date-fns';
import { ar } from 'date-fns/locale';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      إضافة مريض جديد
    </Button>
  );
}

export function AddPatientForm() {
  const initialState = { message: null, errors: {}, success: false };
  const [state, dispatch] = useFormState(createPatientAction, initialState);
  const [date, setDate] = useState<Date>();
  const [patientName, setPatientName] = useState('');
  const [patientEmail, setPatientEmail] = useState('');
  const [accessCode, setAccessCode] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  const generateCode = async () => {
    setIsGenerating(true);
    const result = await handleGenerateCode(patientName);
    if (result.success) {
      setAccessCode(result.success);
      toast({ title: 'نجاح', description: 'تم إنشاء رمز فريد!' });
    } else {
      toast({ title: 'خطأ', description: result.error, variant: 'destructive' });
    }
    setIsGenerating(false);
  };
  
  useEffect(() => {
    if (state?.message) {
        if (state.success) {
            toast({ title: "نجاح", description: state.message });
            // Reset form
            formRef.current?.reset();
            setPatientName('');
            setPatientEmail('');
            setAccessCode('');
            setDate(undefined);
        } else if (state.errors) {
            // Errors are displayed below fields
        } else {
            toast({ title: "خطأ", description: state.message, variant: 'destructive' });
        }
    }
  }, [state, toast]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>إضافة مريض جديد</CardTitle>
        <CardDescription>املأ النموذج لإضافة مريض وإنشاء رمز الوصول الخاص به.</CardDescription>
      </CardHeader>
      <CardContent>
        <form ref={formRef} action={dispatch} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">الاسم الكامل للمريض</Label>
            <Input id="name" name="name" placeholder="على سبيل المثال، جون دو" required value={patientName} onChange={(e) => setPatientName(e.target.value)} />
            {state.errors?.name && <p className="text-sm font-medium text-destructive">{state.errors.name[0]}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="patientEmail">البريد الإلكتروني للمريض</Label>
            <Input id="patientEmail" name="patientEmail" type="email" placeholder="patient@example.com" required value={patientEmail} onChange={(e) => setPatientEmail(e.target.value)} />
            {state.errors?.patientEmail && <p className="text-sm font-medium text-destructive">{state.errors.patientEmail[0]}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="accessCode">رمز الوصول</Label>
            <div className="flex gap-2">
              <Input id="accessCode" name="accessCode" value={accessCode} onChange={(e) => setAccessCode(e.target.value)} placeholder="إنشاء أو إدخال رمز" required />
              <Button type="button" variant="outline" onClick={generateCode} disabled={isGenerating || patientName.length < 3}>
                {isGenerating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                <span className="mr-2 hidden sm:inline">إنشاء</span>
              </Button>
            </div>
             {state.errors?.accessCode && <p className="text-sm font-medium text-destructive">{state.errors.accessCode[0]}</p>}
          </div>
          
          <div className="space-y-2">
              <Label>ملف النتيجة الأولي (اختياري)</Label>
              <Input type="file" name="resultFile" />
              <p className="text-xs text-muted-foreground">PDF, JPG, PNG, etc. يمكنك إضافة المزيد لاحقًا.</p>
          </div>

          <div className="space-y-2">
            <Label>تاريخ توفر النتيجة</Label>
             <Input type="hidden" name="availabilityDate" value={date?.toISOString()} />
            <Popover>
              <PopoverTrigger asChild>
                <Button variant={"outline"} className={cn("w-full justify-start text-left font-normal", !date && "text-muted-foreground")}>
                  <CalendarIcon className="ml-2 h-4 w-4" />
                  {date ? format(date, "PPP", { locale: ar }) : <span>اختر تاريخًا</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar mode="single" selected={date} onSelect={setDate} initialFocus locale={ar} />
              </PopoverContent>
            </Popover>
            {state.errors?.availabilityDate && <p className="text-sm font-medium text-destructive">{state.errors.availabilityDate[0]}</p>}
          </div>

          <SubmitButton />
        </form>
      </CardContent>
    </Card>
  );
}
