export default function EmptyState({ children }) {
  return (
    <div className="my-6 text-center text-muted">
      <img className="mx-auto w-40" src="/images/empty.svg" alt="An open, blank notebook" />
      <p className="mx-auto">{children}</p>
    </div>
  );
}
