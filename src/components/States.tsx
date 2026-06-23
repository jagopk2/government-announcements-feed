type ErrorStateProps = {
  message: string | null
  onRetry: () => void
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="status-banner error" role="alert">
      <p>{message ?? 'Something went wrong.'}</p>
      <button onClick={onRetry} type="button">
        Retry
      </button>
    </div>
  )
}

export function LoadingState() {
  return (
    <div className="status-banner" role="status">
      Loading announcements...
    </div>
  )
}
