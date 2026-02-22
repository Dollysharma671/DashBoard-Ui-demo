interface StatCardProps {
  title: string;
  value: string;
  icon?: React.ReactNode;
  className?: string;
}

export function StatCard({ title, value, icon, className }: StatCardProps) {
  return (
    <div
      className={`bg-white dark:bg-gray-800 p-5 rounded-xl shadow-md 
      hover:scale-105 transition-all duration-300 ${className}`}
    >
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm text-gray-500 dark:text-gray-400">
            {title}
          </h3>
          <p className="text-2xl font-bold text-gray-800 dark:text-white">
            {value}
          </p>
        </div>

        {icon && (
          <div className="text-blue-500 text-3xl">
            {icon}
          </div>
        )}
      </div>
    </div>
  );
}