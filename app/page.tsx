import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-4">
      <p className="text-lg">
        This app demonstrates route-based Loading and Error handling.
      </p>

      <Link
        href="/products"
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        Go to Products Page
      </Link>
    </div>
  );
}
