interface AllocationStatusBadgeProps {
  status: string;
}

export default function AllocationStatusBadge({
  status,
}: AllocationStatusBadgeProps) {
  const styles = {
    Approved: "bg-green-100 text-green-700",
    Pending: "bg-yellow-100 text-yellow-700",
    Rejected: "bg-red-100 text-red-700",
    Draft: "bg-blue-100 text-blue-700",
  };

  return (
    <span
      className={`inline-flex items-center justify-center rounded-full px-3 py-1 text-xs font-semibold ${
        styles[status as keyof typeof styles] ??
        "bg-gray-100 text-gray-700"
      }`}
    >
      {status}
    </span>
  );
}