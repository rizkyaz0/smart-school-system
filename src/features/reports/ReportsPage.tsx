import { useState } from 'react';
import { motion } from 'framer-motion';
import { PageHeader } from '../../components/ui/page-header';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { FileText, Download, Users, ClipboardCheck, BarChart3, BookOpen } from 'lucide-react';
import { cardHover } from '../../utils/animations';

interface ReportType {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  formats: string[];
  badge?: string;
}

const reportTypes: ReportType[] = [
  {
    id: 'attendance',
    title: 'Attendance Report',
    description: 'Daily, monthly, and period-based attendance summaries with present, late, absent, and excused breakdowns.',
    icon: <ClipboardCheck className="h-8 w-8 text-primary" />,
    formats: ['PDF', 'Excel', 'CSV'],
  },
  {
    id: 'student',
    title: 'Student Report',
    description: 'Student academic progress, attendance records, and behavioral notes per student or per class.',
    icon: <Users className="h-8 w-8 text-primary" />,
    formats: ['PDF', 'Excel'],
  },
  {
    id: 'teacher',
    title: 'Teacher Report',
    description: 'Teacher workload summaries, class assignments, attendance, and subject coverage analytics.',
    icon: <BookOpen className="h-8 w-8 text-primary" />,
    formats: ['PDF', 'Excel'],
  },
  {
    id: 'academic',
    title: 'Academic Report',
    description: 'Grade distribution, subject performance, class comparison, and curriculum completion tracking.',
    icon: <BarChart3 className="h-8 w-8 text-primary" />,
    formats: ['PDF', 'Excel', 'CSV'],
    badge: 'Coming Soon',
  },
  {
    id: 'summary',
    title: 'School Summary',
    description: 'Executive summary with total students, teachers, classes, attendance rates, and key performance metrics.',
    icon: <FileText className="h-8 w-8 text-primary" />,
    formats: ['PDF'],
  },
];

export default function ReportsPage() {
  const [exporting, setExporting] = useState<string | null>(null);

  const handleExport = async (reportId: string, _format: string) => {
    setExporting(reportId);
    await new Promise((r) => setTimeout(r, 1200));
    const blob = new Blob([`Mock ${reportId} report data`], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${reportId}-report-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    setExporting(null);
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Reports" description="Generate and export attendance, academic, and operational reports." />

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
         {reportTypes.map((report) => (
           <motion.div key={report.id} {...cardHover}>
             <Card className="flex flex-col h-full">
               <CardHeader>
                 <div className="flex items-start justify-between">
                   {report.icon}
                   {report.badge && <Badge variant="warning">{report.badge}</Badge>}
                 </div>
                 <CardTitle className="mt-3">{report.title}</CardTitle>
                 <p className="text-sm text-muted-foreground">{report.description}</p>
               </CardHeader>
               <CardContent className="mt-auto pt-4">
                 <div className="flex flex-wrap items-center gap-2">
                   {report.formats.map((fmt) => (
                     <Button
                       key={fmt}
                       variant="outline"
                       size="sm"
                       disabled={exporting === report.id || !!report.badge}
                       onClick={() => handleExport(report.id, fmt)}
                     >
                       <Download className="h-3.5 w-3.5 mr-1" />
                       {exporting === report.id ? 'Exporting...' : fmt}
                     </Button>
                   ))}
                 </div>
               </CardContent>
             </Card>
           </motion.div>
         ))}
       </div>
    </div>
  );
}
