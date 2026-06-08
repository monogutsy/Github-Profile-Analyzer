import React from 'react';
import { AlertCircle, CheckCircle, AlertTriangle, Info, X } from 'lucide-react';

type AlertType = 'info' | 'success' | 'warning' | 'error';

interface AlertProps {
  type?: AlertType;
  title?: string;
  message: string;
  onClose?: () => void;
  closable?: boolean;
  icon?: React.ReactNode;
}

const iconMap: Record<AlertType, React.ReactNode> = {
  info: <Info className="w-5 h-5" />,
  success: <CheckCircle className="w-5 h-5" />,
  warning: <AlertTriangle className="w-5 h-5" />,
  error: <AlertCircle className="w-5 h-5" />,
};

export const Alert: React.FC<AlertProps> = ({
  type = 'info',
  title,
  message,
  onClose,
  closable = true,
  icon,
}) => {
  return (
    <div className={`alert alert-${type}`} role="alert" aria-live="polite" aria-atomic="true">
      <div className="flex-shrink-0">
        {icon || iconMap[type]}
      </div>
      <div className="flex-1">
        {title && <p className="alert-title">{title}</p>}
        <p className="alert-message">{message}</p>
      </div>
      {closable && onClose && (
        <button
          onClick={onClose}
          className="flex-shrink-0 text-current hover:opacity-75 transition-opacity"
          aria-label="Close alert"
          type="button"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};