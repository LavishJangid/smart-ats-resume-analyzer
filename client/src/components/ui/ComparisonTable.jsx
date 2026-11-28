export function ComparisonTable({ rows = [] }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Requirement / Keyword</th>
          <th>Category</th>
          <th>JD Count</th>
          <th>Resume Count</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.keyword}>
            <td>{row.keyword}</td>
            <td>{row.category || 'General'}</td>
            <td>{row.jdCount ?? 1}</td>
            <td>{row.resumeCount ?? 0}</td>
            <td>{row.matched ? 'Matched' : 'Missing'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ComparisonTable;
