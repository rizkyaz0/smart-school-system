import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PageHeader } from '../../components/ui/page-header';
import { Badge } from '../../components/ui/badge';
import { Radio, CalendarDays } from 'lucide-react';
import { cardHover } from '../../utils/animations';

export default function AttendancePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Attendance Management"
        description="Monitor and manage school attendance records."
      />

      <div className="grid gap-6 md:grid-cols-2">
         <motion.div {...cardHover}>
           <Link
             to="/attendance/live"
             className="group block rounded-xl border bg-card p-6 shadow-card"
           >
             <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-100 dark:bg-emerald-900/50">
               <Radio className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
             </div>
             <h2 className="text-lg font-semibold text-card-foreground transition-colors group-hover:text-primary">Live Monitoring</h2>
             <p className="mt-1 text-sm text-muted-foreground">
               Real-time RFID scan feed. Monitor student check-ins as they happen.
             </p>
             <div className="mt-4">
               <Badge variant="success">LIVE</Badge>
             </div>
           </Link>
         </motion.div>

         <motion.div {...cardHover}>
           <Link
             to="/attendance/history"
             className="group block rounded-xl border bg-card p-6 shadow-card"
           >
             <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/50">
               <CalendarDays className="h-6 w-6 text-blue-600 dark:text-blue-400" />
             </div>
             <h2 className="text-lg font-semibold text-card-foreground transition-colors group-hover:text-primary">Attendance History</h2>
             <p className="mt-1 text-sm text-muted-foreground">
               View daily and monthly attendance records with search, filters, and export.
             </p>
           </Link>
         </motion.div>
       </div>
    </div>
  );
}
