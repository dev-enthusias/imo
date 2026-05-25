import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export function SectionHeader({
  title,
  subtitle,
  centered = false,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-12",
        centered ? "text-center mx-auto" : "text-left",
        className
      )}
    >
      <div
        className={cn(
          "w-10 h-1 bg-red-600 rounded-full mb-4",
          centered && "mx-auto"
        )}
      />
      <h2 className="text-3xl md:text-4xl font-serif font-semibold text-gray-900">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}
