type RejectionModalProps = {
  value: string;
  onChange: (value: string) => void;
  showError: boolean;
  setShowError: (show: boolean) => void;
};

const RejectionModal = ({
  value,
  onChange,
  showError,
  setShowError,
}: RejectionModalProps) => {
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange(e.target.value);
    setShowError(false); // Reset error state when user types
  };
  return (
    <form className="mt-4 flex flex-col gap-2">
      <label htmlFor="rejection-reason" className="helix-label">
        Reason for rejection
      </label>
      <textarea
        id="rejection-reason"
        value={value}
        onChange={handleChange}
        placeholder="Provide a clear reason for rejecting this document"
        rows={4}
        className={`helix-input mt-1 w-full resize-none ${showError ? 'border-red-500' : ''}`}
        required
      />
      {showError && (
        <p className="text-red-500 text-sm mt-1">
          Please provide a reason for rejection.
        </p>
      )}
    </form>
  );
};

export default RejectionModal;
