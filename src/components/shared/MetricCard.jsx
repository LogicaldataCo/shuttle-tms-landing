import React from 'react';

// Reusable Metric Card Component
// Next.js-ready: Pure component, no external dependencies

const MetricCard = ({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  trendValue,
  color = 'blue',
  className = '',
  size = 'default'
}) => {
  const colorClasses = {
    blue: {
      bg: 'bg-blue-50 dark:bg-blue-950/20',
      text: 'text-blue-600 dark:text-blue-400',
      border: 'border-blue-200 dark:border-blue-800'
    },
    green: {
      bg: 'bg-green-50 dark:bg-green-950/20',
      text: 'text-green-600 dark:text-green-400',
      border: 'border-green-200 dark:border-green-800'
    },
    red: {
      bg: 'bg-red-50 dark:bg-red-950/20',
      text: 'text-red-600 dark:text-red-400',
      border: 'border-red-200 dark:border-red-800'
    },
    yellow: {
      bg: 'bg-yellow-50 dark:bg-yellow-950/20',
      text: 'text-yellow-600 dark:text-yellow-400',
      border: 'border-yellow-200 dark:border-yellow-800'
    },
    purple: {
      bg: 'bg-purple-50 dark:bg-purple-950/20',
      text: 'text-purple-600 dark:text-purple-400',
      border: 'border-purple-200 dark:border-purple-800'
    },
    gray: {
      bg: 'bg-gray-50 dark:bg-gray-950/20',
      text: 'text-gray-600 dark:text-gray-400',
      border: 'border-gray-200 dark:border-gray-800'
    }
  };

  const sizeClasses = {
    small: {
      container: 'p-4',
      title: 'text-sm',
      value: 'text-2xl',
      subtitle: 'text-xs'
    },
    default: {
      container: 'p-6',
      title: 'text-sm font-medium',
      value: 'text-3xl font-bold',
      subtitle: 'text-sm'
    },
    large: {
      container: 'p-8',
      title: 'text-base font-medium',
      value: 'text-4xl font-bold',
      subtitle: 'text-base'
    }
  };

  const classes = colorClasses[color] || colorClasses.blue;
  const sizes = sizeClasses[size] || sizeClasses.default;

  return (
    <div className={`
      ${classes.bg}
      ${classes.border}
      ${sizes.container}
      rounded-xl border bg-white dark:bg-gray-900/50
      backdrop-blur-sm shadow-sm hover:shadow-md
      transition-all duration-200
      ${className}
    `}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className={`
            ${classes.text}
            ${sizes.title}
            uppercase tracking-wide
            mb-2
          `}>
            {title}
          </h3>

          <div className="flex items-baseline gap-2">
            <span className={`
              ${classes.text}
              ${sizes.value}
              leading-none
            `}>
              {typeof value === 'number' ? value.toLocaleString() : value}
            </span>

            {trend && trendValue && (
              <span className={`
                text-xs font-medium px-2 py-1 rounded-full
                ${trend === 'up'
                  ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                  : trend === 'down'
                  ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                  : 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400'
                }
              `}>
                {trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→'} {trendValue}
              </span>
            )}
          </div>

          {subtitle && (
            <p className={`
              ${classes.text}
              ${sizes.subtitle}
              opacity-75 mt-2
            `}>
              {subtitle}
            </p>
          )}
        </div>

        {Icon && (
          <div className={`
            ${classes.bg}
            ${classes.text}
            rounded-lg p-3
            ${size === 'small' ? 'p-2' : size === 'large' ? 'p-4' : 'p-3'}
          `}>
            <Icon size={size === 'small' ? 16 : size === 'large' ? 24 : 20} />
          </div>
        )}
      </div>
    </div>
  );
};

export default MetricCard;
