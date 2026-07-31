import clsx from "clsx";

interface BadgeProps {
  children: React.ReactNode;
  color?: "green" | "red" | "yellow" | "blue" | "gray";
}

export default function Badge({
  children,
  color = "gray",
}: BadgeProps) {
  return (
    <span
      className={clsx(
        "px-3 py-1 rounded-full text-xs font-semibold",
        {
          "bg-green-100 text-green-700": color === "green",
          "bg-red-100 text-red-700": color === "red",
          "bg-yellow-100 text-yellow-700": color === "yellow",
          "bg-blue-100 text-blue-700": color === "blue",
          "bg-gray-100 text-gray-700": color === "gray",
        }
      )}
    >
      {children}
    </span>
  );
}