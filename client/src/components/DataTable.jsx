import Pagination from './Pagination';

function handleRowKeyDown(event, onRowClick, row) {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    onRowClick(row);
  }
}

// columns: [{ key, header, render(row) }]. Rows become keyboard-focusable when onRowClick is given.
export default function DataTable({
  columns,
  rows,
  getRowKey,
  onRowClick,
  pagination,
  onPageChange,
}) {
  const isClickable = Boolean(onRowClick);

  return (
    <div>
      <div className="table-scroll">
        <table className="table">
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column.key} scope="col">
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={getRowKey(row)}
                className={isClickable ? 'table-row-clickable' : undefined}
                tabIndex={isClickable ? 0 : undefined}
                onClick={isClickable ? () => onRowClick(row) : undefined}
                onKeyDown={
                  isClickable ? (event) => handleRowKeyDown(event, onRowClick, row) : undefined
                }
              >
                {columns.map((column) => (
                  <td key={column.key}>{column.render(row)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {pagination && (
        <Pagination
          page={pagination.page}
          totalPages={pagination.totalPages}
          total={pagination.total}
          limit={pagination.limit}
          onPageChange={onPageChange}
        />
      )}
    </div>
  );
}
