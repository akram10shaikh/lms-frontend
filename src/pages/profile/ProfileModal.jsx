export function SelectChevron({ sizeClass = 'w-5 h-5' }) {
  return (
    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
      <svg className={`${sizeClass} text-gray-400`} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
      </svg>
    </div>
  );
}

export default function ProfileModal({
  isOpen,
  onClose,
  title,
  children,
  panelClassName = 'bg-white shadow-lg rounded-2xl p-8 w-full max-w-[550px] mx-auto relative',
  overlayClassName = 'fixed inset-0 bg-black bg-opacity-40 z-50 flex items-start justify-center pt-24',
  hideCloseButton = false,
}) {
  if (!isOpen) {
    return null;
  }

  return (
    <div role="dialog" aria-modal="true" aria-label={title} className={overlayClassName}>
      <div className={panelClassName}>
        {!hideCloseButton && (
          <button
            type="button"
            aria-label={`Close ${title}`}
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-xl"
          >
            ×
          </button>
        )}
        {children}
      </div>
    </div>
  );
}
