"use client";

import { useFormState, useFormStatus } from 'react-dom';
import { useState, useEffect } from 'react';
import { createPatientAction, handleGenerateCode } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { CalendarIcon, Loader2, Sparkles } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      Add Patient
    </Button>
  );
}

export function AddPatientForm() {
  const initialState = { message: null, errors: {}, success: false };
  const [state, dispatch] = useFormState(createPatientAction, initialState);
  const [date, setDate] = useState<Date>();
  const [patientName, setPatientName] = useState('');
  const [accessCode, setAccessCode] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const generateCode = async () => {
    setIsGenerating(true);
    const result = await handleGenerateCode(patientName);
    if (result.success) {
      setAccessCode(result.success);
      toast({ title: 'Success', description: 'Unique code generated!' });
    } else {
      toast({ title: 'Error', description: result.error, variant: 'destructive' });
    }
    setIsGenerating(false);
  };
  
  useEffect(() => {
    if (state.success) {
      toast({ title: "Success", description: state.message });
      setPatientName('');
      setAccessCode('');
      setDate(undefined);
    } else if (state.message && !state.success && state.errors) {
      // Errors are displayed below fields, so a toast might be redundant
    } else if (state.message) {
      toast({ title: "Error", description: state.message, variant: 'destructive' });
    }
  }, [state, toast]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Add New Patient</CardTitle>
        <CardDescription>Fill out the form to add a new patient and generate their result access code.</CardDescription>
      </CardHeader>
      <CardContent>
        <form action={dispatch} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Patient Full Name</Label>
            <Input id="name" name="name" placeholder="e.g., John Doe" required value={patientName} onChange={(e) => setPatientName(e.target.value)} />
            {state.errors?.name && <p className="text-sm font-medium text-destructive">{state.errors.name[0]}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="accessCode">Access Code</Label>
            <div className="flex gap-2">
              <Input id="accessCode" name="accessCode" value={accessCode} readOnly placeholder="Generate a code" />
              <Button type="button" variant="outline" onClick={generateCode} disabled={isGenerating || patientName.length < 3}>
                {isGenerating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                <span className="ml-2 hidden sm:inline">Generate</span>
              </Button>
            </div>
             {state.errors?.accessCode && <p className="text-sm font-medium text-destructive">{state.errors.accessCode[0]}</p>}
          </div>
          
          <div className="space-y-2">
              <Label>Result File</Label>
              <Input type="file" name="resultFile" />
              <p className="text-xs text-muted-foreground">PDF, JPG, PNG accepted. (Upload is mocked)</p>
          </div>

          <div className="space-y-2">
            <Label>Result Availability Date</Label>
             <Input type="hidden" name="availabilityDate" value={date?.toISOString()} />
            <Popover>
              <PopoverTrigger asChild>
                <Button variant={"outline"} className={cn("w-full justify-start text-left font-normal", !date && "text-muted-foreground")}>
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, "PPP") : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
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
