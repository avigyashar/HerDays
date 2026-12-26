export default function LogHistory({ logs, formatDate, onEdit, onDelete }) {
  return (
    <ul className="history">
      {logs.map((log) => (
        <li key={log.id}>
          <details>
            <summary>
              <strong>{formatDate(log.start_date)}{log.end_date && ` to ${formatDate(log.end_date)}`}</strong>
              {log.flow && <span className="badge">{log.flow}</span>}
            </summary>
            <div className="details-body">
              <p>Symptoms: {log.symptoms || "none recorded"}</p>
              <p>Notes: {log.notes || "none"}</p>
              <div className="row">
                <button type="button" className="ghost" onClick={() => onEdit(log)}>Edit</button>
                <button type="button" className="ghost" onClick={() => onDelete(log)}>Delete</button>
              </div>
            </div>
          </details>
        </li>
      ))}
    </ul>
  );
}
