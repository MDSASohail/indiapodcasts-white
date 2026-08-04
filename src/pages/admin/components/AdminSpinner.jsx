// client/src/pages/admin/components/AdminSpinner.jsx

export default function AdminSpinner({ fullPage = false }) {
  if (fullPage) {
    return (
      <div className="flex items-center justify-center h-full min-h-[300px] w-full">
        <Spinner />
      </div>
    )
  }
  return <Spinner />
}

function Spinner() {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="w-8 h-8 border-2 border-border border-t-primary rounded-full animate-spin" />
      <span className="text-xs text-muted">Loading...</span>
    </div>
  )
}