import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Check, Clock, Minus, X } from "lucide-react";
import { useState } from "react";
import { DoseStatus } from "../backend.d";
import AppFooter from "../components/AppFooter";
import AppHeader from "../components/AppHeader";
import { useAllDoseLogs, useMedications } from "../hooks/useQueries";

function formatDate(dateStr: string) {
  try {
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return dateStr;
  }
}

function StatusBadge({ status }: { status: DoseStatus }) {
  if (status === DoseStatus.Taken)
    return (
      <Badge className="bg-success/20 text-success border-0 gap-1">
        <Check className="w-3 h-3" />
        Taken
      </Badge>
    );
  if (status === DoseStatus.Missed)
    return (
      <Badge className="bg-destructive/20 text-destructive border-0 gap-1">
        <X className="w-3 h-3" />
        Missed
      </Badge>
    );
  return (
    <Badge variant="secondary" className="gap-1">
      <Minus className="w-3 h-3" />
      Skipped
    </Badge>
  );
}

export default function HistoryPage() {
  const today = new Date().toISOString().split("T")[0];
  const thirtyDaysAgo = new Date(Date.now() - 30 * 86400000)
    .toISOString()
    .split("T")[0];

  const [fromDate, setFromDate] = useState(thirtyDaysAgo);
  const [toDate, setToDate] = useState(today);
  const [filterMedId, setFilterMedId] = useState<string>("all");

  const { data: meds } = useMedications();
  const { data: logs, isLoading } = useAllDoseLogs(fromDate, toDate);

  const filteredLogs = (logs ?? []).filter((log) => {
    if (filterMedId === "all") return true;
    return log.medicationId.toString() === filterMedId;
  });

  const medMap = new Map((meds ?? []).map((m) => [m.id.toString(), m.name]));

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <AppHeader />
      <main
        className="flex-1 container mx-auto px-4 py-8"
        data-ocid="history.section"
      >
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-foreground">
            Dose History
          </h1>
          <p className="text-muted-foreground mt-1">
            Track your medication adherence over time
          </p>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <Label>Medication</Label>
                <Select value={filterMedId} onValueChange={setFilterMedId}>
                  <SelectTrigger data-ocid="history.select">
                    <SelectValue placeholder="All medications" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All medications</SelectItem>
                    {(meds ?? []).map((m) => (
                      <SelectItem key={m.id.toString()} value={m.id.toString()}>
                        {m.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>From</Label>
                <Input
                  type="date"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  data-ocid="history.input"
                />
              </div>
              <div className="space-y-1.5">
                <Label>To</Label>
                <Input
                  type="date"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  data-ocid="history.input"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Table */}
        <Card>
          <CardHeader>
            <CardTitle>Dose Logs ({filteredLogs.length} records)</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {isLoading ? (
              <div className="p-6 space-y-3" data-ocid="history.loading_state">
                {[1, 2, 3, 4].map((i) => (
                  <Skeleton key={i} className="h-10 rounded" />
                ))}
              </div>
            ) : filteredLogs.length === 0 ? (
              <div
                className="py-16 text-center"
                data-ocid="history.empty_state"
              >
                <Clock className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">
                  No dose logs found for the selected period
                </p>
              </div>
            ) : (
              <Table data-ocid="history.table">
                <TableHeader>
                  <TableRow>
                    <TableHead>Medication</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Scheduled Time</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Notes</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredLogs.map((log, i) => (
                    <TableRow
                      key={log.id.toString()}
                      data-ocid={`history.row.${i + 1}`}
                    >
                      <TableCell className="font-medium">
                        {medMap.get(log.medicationId.toString()) ?? "Unknown"}
                      </TableCell>
                      <TableCell>{formatDate(log.scheduledDate)}</TableCell>
                      <TableCell>{log.scheduledTime}</TableCell>
                      <TableCell>
                        <StatusBadge status={log.status} />
                      </TableCell>
                      <TableCell className="text-muted-foreground text-sm">
                        {log.notes ?? "—"}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </main>
      <AppFooter />
    </div>
  );
}
