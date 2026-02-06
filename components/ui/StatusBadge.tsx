interface StatusBadgeProps {
  status: 'safe' | 'warning' | 'danger'
  children: React.ReactNode
  icon?: React.ReactNode
}

export default function StatusBadge({ status, children, icon }: StatusBadgeProps) {
  const classes = {
    safe: 'status-safe',
    warning: 'status-warning',
    danger: 'status-danger',
  }

  return (
    <div className={`${classes[status]} inline-flex items-center gap-2 font-medium`}>
      {icon && <span>{icon}</span>}
      <span>{children}</span>
    </div>
  )
}
