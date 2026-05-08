import { useEffect, useState } from 'react';

let toastId = 0;
const toasts = [];
let setToastsState = null;

const showToast = (message, type = 'info') => {
  const id = toastId++;
  const toast = { id, message, type };
  toasts.push(toast);
  if (setToastsState) {
    setToastsState([...toasts]);
  }
  
  setTimeout(() => {
    const index = toasts.findIndex(t => t.id === id);
    if (index > -1) {
      toasts.splice(index, 1);
      if (setToastsState) {
        setToastsState([...toasts]);
      }
    }
  }, 3000);
};

export const toast = {
  success: (message) => showToast(message, 'success'),
  error: (message) => showToast(message, 'error'),
  info: (message) => showToast(message, 'info'),
  warning: (message) => showToast(message, 'warning'),
};

const ToastContainer = () => {
  const [toastList, setToastList] = useState([]);

  useEffect(() => {
    setToastsState = setToastList;
    return () => {
      setToastsState = null;
    };
  }, []);

  const getToastStyles = (type) => {
    const styles = {
      success: 'bg-green-500',
      error: 'bg-red-500',
      info: 'bg-blue-500',
      warning: 'bg-yellow-500',
    };
    return styles[type] || styles.info;
  };

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {toastList.map((toast) => (
        <div
          key={toast.id}
          className={`${getToastStyles(toast.type)} text-white px-6 py-3 rounded-lg shadow-lg animate-slide-in-right min-w-[300px]`}
        >
          {toast.message}
        </div>
      ))}
    </div>
  );
};

export default ToastContainer;
