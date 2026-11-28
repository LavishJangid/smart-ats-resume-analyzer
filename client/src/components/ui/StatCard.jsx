export function StatCard({ label, value, helper }) {
  return (
    <div>
      <span>{label}</span>
      <strong>{value}</strong>
      {helper ? <p>{helper}</p> : null}
    </div>
  );
}

export default StatCard;
