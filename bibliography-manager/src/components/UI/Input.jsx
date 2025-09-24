import React, { forwardRef } from 'react';

const Input = forwardRef(({ 
  label, 
  error, 
  hint, 
  required = false, 
  className = '', 
  type = 'text',
  ...props 
}, ref) => {
  const inputClasses = [
    'input-field',
    error ? 'border-red-300 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500',
    className
  ].join(' ');

  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-sm font-medium text-gray-700">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      <input
        ref={ref}
        type={type}
        className={inputClasses}
        {...props}
      />
      
      {hint && !error && (
        <p className="text-sm text-gray-500">{hint}</p>
      )}
      
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
