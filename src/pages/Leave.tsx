import MainLayout from "../layouts/MainLayout";
import { useDashboardStore } from "../store/useDashboardStore";

import LeaveSummaryCard from "../components/leave/LeaveSummaryCard";
import LeaveRequestForm from "../components/leave/LeaveRequestForm";
import LeaveHistoryTable from "../components/leave/LeaveHistoryTable";

export default function Leave() {
  const { leaves } = useDashboardStore();

  if (!leaves) {
    return (
      <MainLayout>
        <div>Loading...</div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <h1 className="mb-8 text-3xl font-bold">
        Leave Management
      </h1>

      <div className="mb-8 grid gap-6 md:grid-cols-4">
        <LeaveSummaryCard
          title="Annual Leave"
          value={leaves.annual}
          color="text-blue-600"
        />

        <LeaveSummaryCard
          title="Remaining"
          value={leaves.remaining}
          color="text-green-600"
        />

        <LeaveSummaryCard
          title="Pending"
          value={leaves.pending}
          color="text-orange-500"
        />

        <LeaveSummaryCard
          title="Approved"
          value={leaves.approved}
          color="text-purple-600"
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <LeaveRequestForm />

        <LeaveHistoryTable />
      </div>
    </MainLayout>
  );
}