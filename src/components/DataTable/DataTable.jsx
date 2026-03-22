import { useState, useMemo } from 'react';
import './DataTable.css';

// Sort Icon
const SortIcon = ({ direction }) => (
  <span className="sort-icon">
    {direction === 'asc' ? (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="18 15 12 9 6 15" />
      </svg>
    ) : direction === 'desc' ? (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="6 9 12 15 18 9" />
      </svg>
    ) : (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.3">
        <polyline points="18 15 12 9 6 15" />
        <polyline points="6 9 12 15 18 9" transform="translate(0, 6)" />
      </svg>
    )}
  </span>
);

// Page Sizes
const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

export default function DataTable({
  columns = [],
  data = [],
  searchPlaceholder = 'Tìm kiếm...',
  filters = [],
  onSearch,
  onFilter,
  onSort,
  onPageChange,
  onRowClick,
  onEdit,
  onDelete,
  onView,
  currentPage = 1,
  totalPages = 1,
  totalItems = 0,
  itemsPerPage = 10,
  loading = false,
  emptyMessage = 'Không có dữ liệu',
  selectable = false,
  onBulkAction,
}) {
  const [searchValue, setSearchValue] = useState('');
  const [sortKey, setSortKey] = useState(null);
  const [sortDir, setSortDir] = useState(null);
  const [selectedRows, setSelectedRows] = useState(new Set());
  const [activeFilters, setActiveFilters] = useState({});
  const [showFilterDropdown, setShowFilterDropdown] = useState(null);

  // Handle search
  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchValue(value);
    if (onSearch) onSearch(value);
  };

  // Handle sort
  const handleSort = (key) => {
    let newDir;
    if (sortKey === key) {
      if (sortDir === 'asc') newDir = 'desc';
      else if (sortDir === 'desc') newDir = null;
      else newDir = 'asc';
    } else {
      newDir = 'asc';
    }
    setSortKey(newDir ? key : null);
    setSortDir(newDir);
    if (onSort) onSort({ key: newDir ? key : null, direction: newDir });
  };

  // Handle filter
  const handleFilter = (key, value) => {
    const newFilters = { ...activeFilters, [key]: value };
    setActiveFilters(newFilters);
    if (onFilter) onFilter(newFilters);
    setShowFilterDropdown(null);
  };

  // Handle row selection
  const handleSelectRow = (id) => {
    const newSelected = new Set(selectedRows);
    if (newSelected.has(id)) newSelected.delete(id);
    else newSelected.add(id);
    setSelectedRows(newSelected);
  };

  const handleSelectAll = () => {
    if (selectedRows.size === data.length) {
      setSelectedRows(new Set());
    } else {
      setSelectedRows(new Set(data.map((row) => row.id)));
    }
  };

  // Pagination helpers
  const startItem = totalItems > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  // Generate page numbers
  const pageNumbers = useMemo(() => {
    const pages = [];
    const maxVisible = 5;
    let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let end = Math.min(totalPages, start + maxVisible - 1);
    if (end - start < maxVisible - 1) {
      start = Math.max(1, end - maxVisible + 1);
    }
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  }, [currentPage, totalPages]);

  return (
    <div className="data-table-wrapper">
      {/* Toolbar */}
      <div className="data-table-toolbar">
        {/* Search */}
        <div className="search-box">
          <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            className="search-input"
            placeholder={searchPlaceholder}
            value={searchValue}
            onChange={handleSearch}
          />
          {searchValue && (
            <button
              className="search-clear"
              onClick={() => {
                setSearchValue('');
                if (onSearch) onSearch('');
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          )}
        </div>

        {/* Filters */}
        {filters.length > 0 && (
          <div className="filter-group">
            {filters.map((filter) => (
              <div key={filter.key} className="filter-dropdown-wrapper">
                <button
                  className={`filter-btn ${activeFilters[filter.key] ? 'active' : ''}`}
                  onClick={() =>
                    setShowFilterDropdown(showFilterDropdown === filter.key ? null : filter.key)
                  }
                >
                  {filter.label}
                  {activeFilters[filter.key] && (
                    <span className="filter-active-dot" />
                  )}
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
                {showFilterDropdown === filter.key && (
                  <div className="filter-dropdown">
                    <button
                      className={`filter-option ${!activeFilters[filter.key] ? 'selected' : ''}`}
                      onClick={() => handleFilter(filter.key, '')}
                    >
                      Tất cả
                    </button>
                    {filter.options.map((opt) => (
                      <button
                        key={opt.value}
                        className={`filter-option ${activeFilters[filter.key] === opt.value ? 'selected' : ''}`}
                        onClick={() => handleFilter(filter.key, opt.value)}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Bulk Actions */}
        {selectable && selectedRows.size > 0 && onBulkAction && (
          <div className="bulk-actions">
            <span className="bulk-count">{selectedRows.size} đã chọn</span>
            {onBulkAction.map((action) => (
              <button
                key={action.label}
                className={`bulk-btn bulk-btn-${action.type || 'default'}`}
                onClick={() => action.onClick(Array.from(selectedRows))}
              >
                {action.icon}
                {action.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Table */}
      <div className="data-table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              {selectable && (
                <th className="col-check">
                  <input
                    type="checkbox"
                    checked={data.length > 0 && selectedRows.size === data.length}
                    onChange={handleSelectAll}
                  />
                </th>
              )}
              {columns.map((col) => (
                <th
                  key={col.key}
                  style={{ width: col.width }}
                  className={col.sortable ? 'sortable' : ''}
                  onClick={() => col.sortable && handleSort(col.key)}
                >
                  <div className="th-content">
                    <span>{col.header}</span>
                    {col.sortable && (
                      <SortIcon direction={sortKey === col.key ? sortDir : null} />
                    )}
                  </div>
                </th>
              ))}
              {(onEdit || onDelete || onView) && <th className="col-actions">Thao tác</th>}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={columns.length + (selectable ? 1 : 0) + (onEdit || onDelete || onView ? 1 : 0)} className="loading-cell">
                  <div className="loading-spinner">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2.5" strokeLinecap="round">
                      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83">
                        <animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur="1s" repeatCount="indefinite"/>
                      </path>
                    </svg>
                    <span>Đang tải dữ liệu...</span>
                  </div>
                </td>
              </tr>
            ) : data.length === 0 ? (
              <tr>
                <td colSpan={columns.length + (selectable ? 1 : 0) + (onEdit || onDelete || onView ? 1 : 0)} className="empty-cell">
                  <div className="empty-state">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#cbd5e1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="9" y1="15" x2="15" y2="15" />
                    </svg>
                    <p>{emptyMessage}</p>
                  </div>
                </td>
              </tr>
            ) : (
              data.map((row) => (
                <tr
                  key={row.id || row._id || Math.random()}
                  className={`${selectedRows.has(row.id || row._id) ? 'row-selected' : ''} ${onRowClick ? 'clickable' : ''}`}
                  onClick={() => onRowClick && onRowClick(row)}
                >
                  {selectable && (
                    <td className="col-check" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        checked={selectedRows.has(row.id || row._id)}
                        onChange={() => handleSelectRow(row.id || row._id)}
                      />
                    </td>
                  )}
                  {columns.map((col) => (
                    <td key={col.key}>
                      {col.render ? col.render(row[col.key], row) : row[col.key]}
                    </td>
                  ))}
                  {(onEdit || onDelete || onView) && (
                    <td className="col-actions" onClick={(e) => e.stopPropagation()}>
                      <div className="action-buttons">
                        {onView && (
                          <button
                            className="action-btn action-view"
                            onClick={() => onView(row)}
                            title="Xem"
                          >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                              <circle cx="12" cy="12" r="3" />
                            </svg>
                          </button>
                        )}
                        {onEdit && (
                          <button
                            className="action-btn action-edit"
                            onClick={() => onEdit(row)}
                            title="Sửa"
                          >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                            </svg>
                          </button>
                        )}
                        {onDelete && (
                          <button
                            className="action-btn action-delete"
                            onClick={() => onDelete(row)}
                            title="Xóa"
                          >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="3 6 5 6 21 6" />
                              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                              <line x1="10" y1="11" x2="10" y2="17" />
                              <line x1="14" y1="11" x2="14" y2="17" />
                            </svg>
                          </button>
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {!loading && data.length > 0 && (
        <div className="data-table-pagination">
          <div className="pagination-info">
            Hiển thị {startItem}–{endItem} trong {totalItems.toLocaleString()} mục
          </div>

          <div className="pagination-controls">
            <select
              className="page-size-select"
              value={itemsPerPage}
              onChange={(e) => {
                if (onPageChange) onPageChange(1, Number(e.target.value));
              }}
            >
              {PAGE_SIZE_OPTIONS.map((size) => (
                <option key={size} value={size}>
                  {size} / trang
                </option>
              ))}
            </select>

            <div className="pagination-pages">
              <button
                className="page-btn page-nav"
                disabled={currentPage === 1}
                onClick={() => onPageChange && onPageChange(currentPage - 1)}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>

              {pageNumbers[0] > 1 && (
                <>
                  <button className="page-btn" onClick={() => onPageChange && onPageChange(1)}>1</button>
                  {pageNumbers[0] > 2 && <span className="page-ellipsis">...</span>}
                </>
              )}

              {pageNumbers.map((num) => (
                <button
                  key={num}
                  className={`page-btn ${num === currentPage ? 'active' : ''}`}
                  onClick={() => onPageChange && onPageChange(num)}
                >
                  {num}
                </button>
              ))}

              {pageNumbers[pageNumbers.length - 1] < totalPages && (
                <>
                  {pageNumbers[pageNumbers.length - 1] < totalPages - 1 && (
                    <span className="page-ellipsis">...</span>
                  )}
                  <button
                    className="page-btn"
                    onClick={() => onPageChange && onPageChange(totalPages)}
                  >
                    {totalPages}
                  </button>
                </>
              )}

              <button
                className="page-btn page-nav"
                disabled={currentPage === totalPages}
                onClick={() => onPageChange && onPageChange(currentPage + 1)}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
