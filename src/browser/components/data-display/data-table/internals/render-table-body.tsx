import { h } from '@stencil/core';
import type { CollectionIdentity } from '../../../../utils/collection-identity';

import { getDataTableCellSlotName, getDataTableRowGutterSlotName } from '../data-table-cell';
import type { DataTableItem, DataTableRowAction, TableColumn } from '../data-table.types';
import { getHeaderLabel } from './data-access';
import { renderDataTableRowActions } from './render-row-actions';
import type { DataTableModel, DataTableRowModel } from './table-model';

export interface RenderDataTableBodyOptions {
  model: DataTableModel;
  loading: boolean;
  twoLineRows?: boolean;
  canStack?: boolean;
  onRowClick: (item: DataTableItem, index: number, event: MouseEvent) => void;
  onRowKeyDown: (item: DataTableItem, index: number, event: KeyboardEvent) => void;
  onRowCheckboxChange: (item: DataTableItem, index: number, event: Event) => void;
  onRowAction: (item: DataTableItem, index: number, action: DataTableRowAction, event: MouseEvent) => void;
  renderCell: (item: DataTableItem, column: TableColumn) => unknown;
}

export function renderDataTableBody(options: RenderDataTableBodyOptions) {
  const { model } = options;

  return (
    <tbody>
      {options.loading ? (
        <tr role="row">
          <td colSpan={model.columnSpan} class="loading-placeholder-cell" role="gridcell">
            <div class="table-loading-state">
              <q-progress
                variant="circular"
                indeterminate={true}
                size="sm"
                ariaLabel="Loading table data"
              />
            </div>
          </td>
        </tr>
      ) : model.items.length === 0 ? (
        <tr role="row">
          <td colSpan={model.columnSpan} class="empty-cell" role="gridcell">
            <slot name="empty">No data available</slot>
          </td>
        </tr>
      ) : (
        model.rows.flatMap(row =>
          row.startsGroup && row.group ? [renderDataTableGroupRow(row, model.columnSpan), renderDataTableRow(row, options)] : [renderDataTableRow(row, options)],
        )
      )}
    </tbody>
  );
}

function renderDataTableGroupRow(row: DataTableRowModel, columnSpan: number) {
  if (!row.group) return null;

  return (
    <tr key={`group:${row.renderKey}`} class="row-group" role="row" aria-label={row.group.label}>
      <td class="row-group-cell" colSpan={columnSpan} role="gridcell">
        {row.group.label}
      </td>
    </tr>
  );
}

function renderDataTableRow(row: DataTableRowModel, options: RenderDataTableBodyOptions) {
  const { model } = options;

  return (
    <tr
      key={row.renderKey}
      class={{
        'row-el': true,
        'is-clickable': model.rowClickable,
        'is-selected': row.selected,
      }}
      tabindex={model.rowClickable ? '0' : undefined}
      role="row"
      aria-selected={row.selected ? 'true' : 'false'}
      onClick={model.rowClickable ? event => options.onRowClick(row.item, row.index, event) : undefined}
      onKeyDown={model.rowClickable ? event => options.onRowKeyDown(row.item, row.index, event) : undefined}
    >
      {model.rowGutter !== 'none' && (
        <td key="row-gutter" class="cell-row-gutter" part="row-gutter-cell" role="gridcell">
          <div class="row-gutter-content">
            {model.rowGutter === 'numbers' ? row.index + model.rowNumberOffset + 1 :
              model.rowGutter === 'custom' ? <slot name={getDataTableRowGutterSlotName(row.identity)} /> : null}
          </div>
        </td>
      )}
      {model.selectable && (
        <td key="selection" class="cell-selection" role="gridcell">
          <input
            type="checkbox"
            class="checkbox-input"
            checked={row.selected}
            onChange={event => options.onRowCheckboxChange(row.item, row.index, event)}
            aria-label={`Select row ${row.index + 1}`}
          />
        </td>
      )}
      {model.columns.map(columnModel => {
        const className = getCellClassName(
          columnModel.column,
          row.item,
          row.index,
        );

        return (
          <td
            key={columnModel.renderKey}
            class={className}
            part={getCellPartNames(className)}
            role="gridcell"
          >
            {options.canStack && (
              <span class="cell-label" aria-hidden="true">{getHeaderLabel(columnModel.column)}</span>
            )}
            {renderCellContent(row, columnModel.column, columnModel.identity, options)}
          </td>
        );
      })}
      {renderDataTableRowActions({
        actions: model.rowActions,
        item: row.item,
        index: row.index,
        onRowAction: (action, event) => options.onRowAction(row.item, row.index, action, event),
      })}
    </tr>
  );
}

function renderCellContent(
  row: DataTableRowModel,
  column: TableColumn,
  columnIdentity: CollectionIdentity,
  options: RenderDataTableBodyOptions,
) {
  const value = options.renderCell(row.item, column);
  const plainText = typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean';
  let content = value;
  if (options.twoLineRows && plainText) {
    const text = <span class="cell-text-value">{String(value)}</span>;
    content = column.overflowTooltip ? (
      <span class="cell-text" tabindex="-1">
        {text}
        <q-tooltip content={String(value)} />
      </span>
    ) : text;
  }
  const slot = <slot name={getDataTableCellSlotName(columnIdentity, row.identity)}>{content}</slot>;
  return options.twoLineRows ? <div class="cell-content" part="cell-content">{slot}</div> : slot;
}

function getCellClassName(
  column: TableColumn,
  item: DataTableItem,
  rowIndex: number,
): string {
  const classes = [
    column.className,
    column.sticky === 'start' ? 'is-sticky-start' : undefined,
  ];

  try {
    classes.push(
      typeof column.cellClassName === 'function'
        ? column.cellClassName(item, rowIndex, column)
        : column.cellClassName,
    );
  } catch (error) {
    console.error('QDataTable: Cell class function failed', error);
  }

  return classes.filter(Boolean).join(' ');
}

function getCellPartNames(className: string): string {
  const classParts = className.split(/\s+/).filter(Boolean);
  return ['cell', ...new Set(classParts)].join(' ');
}
