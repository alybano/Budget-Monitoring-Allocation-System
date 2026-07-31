"use client";

import { Eye, Pencil, Trash2 } from "lucide-react";

interface AllocationActionsProps {
  onView?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}

export default function AllocationActions({
  onView,
  onEdit,
  onDelete,
}: AllocationActionsProps) {
  return (
    <div className="flex items-center justify-center gap-2">

      <button
        onClick={onView}
        className="p-2 rounded-lg bg-blue-50 hover:bg-blue-100 transition"
        title="View"
      >
        <Eye
          size={18}
          className="text-blue-600"
        />
      </button>

      <button
        onClick={onEdit}
        className="p-2 rounded-lg bg-yellow-50 hover:bg-yellow-100 transition"
        title="Edit"
      >
        <Pencil
          size={18}
          className="text-yellow-600"
        />
      </button>

      <button
        onClick={onDelete}
        className="p-2 rounded-lg bg-red-50 hover:bg-red-100 transition"
        title="Delete"
      >
        <Trash2
          size={18}
          className="text-red-600"
        />
      </button>

    </div>
  );
}