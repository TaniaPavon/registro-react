export default function Alert({ type, message }) {
  const base = "border p-3 rounded-lg mb-4";
  const color =
    type === "error"
      ? "bg-red-100 text-red-700 border-red-400"
      : "bg-green-100 text-green-700 border-green-400";

  return <div className={`${base} ${color}`}>{message}</div>;
}

