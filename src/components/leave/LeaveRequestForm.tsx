import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";

const schema = z.object({
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().min(1, "End date is required"),
  leaveType: z.string().min(1, "Leave type is required"),
  reason: z.string().min(5, "Reason should be at least 5 characters"),
});

type FormData = z.infer<typeof schema>;

export default function LeaveRequestForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: FormData) => {
    console.log(data);

    toast.success("Leave request submitted successfully!");

    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5 rounded-xl bg-white dark:bg-gray-800 p-6 shadow"
    >
      <h2 className="text-2xl font-bold">
        Leave Request
      </h2>

      <div>
        <label>Start Date</label>

        <input
          type="date"
          {...register("startDate")}
          className="mt-2 w-full rounded-lg border p-3"
        />

        <p className="text-red-500">
          {errors.startDate?.message}
        </p>
      </div>

      <div>
        <label>End Date</label>

        <input
          type="date"
          {...register("endDate")}
          className="mt-2 w-full rounded-lg border p-3"
        />

        <p className="text-red-500">
          {errors.endDate?.message}
        </p>
      </div>

      <div>
        <label>Leave Type</label>

        <select
          {...register("leaveType")}
          className="mt-2 w-full rounded-lg border p-3"
        >
          <option value="">Select</option>
          <option>Casual Leave</option>
          <option>Sick Leave</option>
          <option>Annual Leave</option>
          <option>Work From Home</option>
        </select>

        <p className="text-red-500">
          {errors.leaveType?.message}
        </p>
      </div>

      <div>
        <label>Reason</label>

        <textarea
          rows={4}
          {...register("reason")}
          className="mt-2 w-full rounded-lg border p-3"
        />

        <p className="text-red-500">
          {errors.reason?.message}
        </p>
      </div>

      <button
        className="rounded-lg bg-blue-600 px-6 py-3 text-white"
      >
        Submit Request
      </button>
    </form>
  );
}