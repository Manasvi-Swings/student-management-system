// grey placeholder rows shown while the students are loading for the first time
function TableSkeleton({ rows = 6 }) {
  const items = [];
  for (let i = 0; i < rows; i++) {
    items.push(
      <div className="skeleton-row" key={i}>
        <span className="skeleton circle"></span>
        <span className="skeleton line wide"></span>
        <span className="skeleton line"></span>
        <span className="skeleton line"></span>
        <span className="skeleton line short"></span>
      </div>
    );
  }

  return (
    <div className="table-wrapper" aria-busy="true">
      <span className="sr-only">Loading students</span>
      {items}
    </div>
  );
}

export default TableSkeleton;
