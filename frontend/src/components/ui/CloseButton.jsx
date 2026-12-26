export default function CloseButton({ onClick, label = "Close" }) {
  return <button type="button" className="close" aria-label={label} title={label} onClick={onClick}>×</button>;
}
