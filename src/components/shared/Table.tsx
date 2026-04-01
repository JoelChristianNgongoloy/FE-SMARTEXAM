import React from "react";
import type { ReactNode } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowDown, faArrowUp } from "@fortawesome/free-solid-svg-icons";

// --- TYPES ---
export interface TableColumn<T> {
  key: string;
  header: string | ReactNode;
  render?: (item: T) => ReactNode;
  sortable?: boolean;
  width?: string;
}

export interface TableProps<T> {
  data: T[];
  columns: TableColumn<T>[];
  sortField?: string;
  sortDirection?: "asc" | "desc";
  onSortChange?: (field: string, direction: "asc" | "desc") => void;
  onRowClick?: (item: T) => void;
  actions?: (item: T) => ReactNode;
  emptyMessage?: string | ReactNode;
  loading?: boolean;
  getRowId?: (item: T) => string | number;
}

// --- MAIN COMPONENT ---
export default function Table<T>({
  data,
  columns,
  sortField,
  sortDirection,
  onSortChange,
  onRowClick,
  actions,
  emptyMessage = "No Data Yet.",
  loading = false,
  getRowId,
}: TableProps<T>) {

  const getItemId = (item: T, index: number): string | number => {
    if (getRowId) return getRowId(item);
    const id = (item as Record<string, unknown>).id;
    return typeof id === 'string' || typeof id === 'number' ? id : index;
  };

  const handleSort = (field: string) => {
    if (!onSortChange) return;
    let newDirection: "asc" | "desc" = "asc";
    if (sortField === field) {
      newDirection = sortDirection === "asc" ? "desc" : "asc";
    }
    onSortChange(field, newDirection);
  };

  const renderHeader = (column: TableColumn<T>) => {
    if (!column.sortable || !onSortChange) {
      return column.header;
    }

    const isSorted = sortField === column.key;

    return (
      <div
        className="flex items-center gap-2 cursor-pointer select-none group hover:text-primary-600 transition-colors"
        onClick={() => handleSort(column.key)}
      >
        <span>{column.header}</span>
        {/* Ikon Sort dari FontAwesome dengan warna Smart Edu */}
        <span className={`text-[10px] transition-transform duration-200 ${isSorted ? "text-primary-500" : "text-primary-300 group-hover:text-primary-500"}`}>
          {isSorted && sortDirection === "asc" ? (
            <FontAwesomeIcon icon={faArrowUp} />
          ) : (
            <FontAwesomeIcon icon={faArrowDown} />
          )}
        </span>
      </div>
    );
  };

  return (
    // Wrapper: Sudut melengkung, background putih, border abu terang
    <div className="w-full bg-white-00 rounded-xl border border-white-100 overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm border-collapse">
          
          {/* Header Tabel: Background biru sangat muda (primary-50), Teks Biru (primary-500) */}
          <thead className="bg-primary-50 text-primary-500 font-semibold border-b border-white-100">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="px-6 py-4 whitespace-nowrap"
                  style={column.width ? { width: column.width } : undefined}
                >
                  {renderHeader(column)}
                </th>
              ))}
              {actions && (
                <th className="px-6 py-4 whitespace-nowrap text-right">
                  Action
                </th>
              )}
            </tr>
          </thead>

          {/* Body Tabel */}
          <tbody className="divide-y divide-white-100">
            {loading ? (
              // --- STATE LOADING ---
              <tr>
                <td colSpan={columns.length + (actions ? 1 : 0)} className="px-6 py-16 text-center text-white-400">
                  <div className="flex flex-col items-center justify-center gap-3">
                    <svg className="animate-spin h-8 w-8 text-primary-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span className="text-sm font-medium">Loading data...</span>
                  </div>
                </td>
              </tr>
            ) : data.length === 0 ? (
              // --- STATE KOSONG ---
              <tr>
                <td colSpan={columns.length + (actions ? 1 : 0)} className="px-6 py-16 text-center text-white-400 font-medium">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              // --- STATE ADA DATA ---
              data.map((item, index) => (
                <tr
                  key={getItemId(item, index)}
                  onClick={() => onRowClick?.(item)}
                  // Efek hover baris tabel pakai warna primary-50 dengan opacity
                  className={`transition-colors ${onRowClick ? "cursor-pointer" : ""} hover:bg-primary-50/50`}
                >
                  {columns.map((column) => (
                    <td key={column.key} className="px-6 py-4 align-middle text-black-700">
                      {column.render ? column.render(item) : (item as Record<string, ReactNode>)[column.key]}
                    </td>
                  ))}
                  {actions && (
                    <td className="px-6 py-4 align-middle text-right">
                      {actions(item)}
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}