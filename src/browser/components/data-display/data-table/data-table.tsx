import { Component, Element, Prop, Event, EventEmitter, h } from '@stencil/core';
import type {
  DataTableItem,
  DataTableKey,
  DataTableRowAction,
  DataTableRowGrouper,
  DataTableRowGutter,
  DataTableSortDirection,
  DataTableSortMode,
  QDataTableRowActionDetail,
  QDataTableRowClickDetail,
  QDataTableSelectionChangeDetail,
  QDataTableSortChangeDetail,
  TableColumn,
} from './data-table.types';
import { getItemKey, parseDataTableItems, renderDataTableCell } from './internals/data-access';
import { renderDataTableBody } from './internals/render-table-body';
import { renderDataTableHead } from './internals/render-table-head';
import { renderDataTableToolbar } from './internals/render-toolbar';
import { isInteractiveDataTableTarget } from './internals/row-events';
import { isDataTableColumnSortable } from './internals/sort';
import { getDataTableModel } from './internals/table-model';
import { getAllItemKeys, getSelectedItems, toggleSelectedKey } from './internals/selection';

/**
 * Data grid with optional toolbar, search, row activation, and multi-row selection.
 * @slot toolbar-left - Content placed before the search and filters area.
 * @slot filters - Filter controls displayed in the left toolbar group.
 * @slot actions - Action controls displayed in the right toolbar group.
 * @slot empty - Empty-state content shown when no rows are available.
 * @slot footer - Footer content rendered below the scrollable table.
 * @slot q-data-table-cell-* - Framework adapter cell content keyed by column and stable row key.
 * @slot q-data-table-row-gutter-* - Custom row gutter content keyed by stable row identity.
 * @cssprop --q-table-row-gutter-width - Row gutter width, including padding (default 36px).
 * @cssprop --q-table-max-height - Maximum height for the scrollable table area.
 * @cssprop --q-table-cell-line-height - Line height in two-line row mode (default 1.5).
 * @cssprop --q-table-cell-content-height - Reserved content height in two-line row mode (default 2lh).
 * @cssprop --q-table-group-bg - Background color for row-group divider rows.
 * @cssprop --q-table-group-fg - Text color for row-group divider rows.
 * @cssprop --q-table-group-border - Border color for row-group divider rows.
 * @cssprop --q-table-group-padding - Padding for row-group divider cells.
 * @cssprop --q-table-dropdown-bg - Background color forwarded to slotted q-dropdown controls.
 * @cssprop --q-table-dropdown-menu-bg - Menu background color forwarded to slotted q-dropdown controls.
 * @cssprop --q-table-dropdown-border - Border style forwarded to slotted q-dropdown controls.
 * @cssprop --q-table-dropdown-primary - Primary color forwarded to slotted q-dropdown controls.
 * @cssprop --q-table-dropdown-fg - Foreground color forwarded to slotted q-dropdown controls.
 * @cssprop --q-table-sticky-column-bg - Background color for body cells in a sticky start column.
 * @cssprop --q-table-sticky-column-hover-bg - Background color for sticky start cells in a hovered row.
 * @cssprop --q-table-sticky-column-selected-bg - Background color for sticky start cells in a selected row.
 * @cssprop --q-table-sticky-column-selected-hover-bg - Background color for sticky start cells in a selected, hovered row.
 */
@Component({
  tag: 'q-data-table',
  styleUrl: 'data-table.css',
  shadow: true,
})
export class QDataTable {
  /** Column definitions or a JSON-encoded array. */
  @Prop() columns: TableColumn[] | string = [];
  /** Row data or a JSON-encoded array. */
  @Prop() items: DataTableItem[] | string = [];
  /** Row field used as the stable selection and render key. Falls back to the row index. */
  @Prop() keyField: string = 'id';

  /** Reserves two text lines per data cell; rich cells must fit the same content height. */
  @Prop({ reflect: true }) twoLineRows: boolean = false;
  /** Stack labeled cells below 44rem. Grids with selection, sorting, action columns, custom gutters or fixed-height rows retain the scrollable layout. */
  @Prop({ reflect: true }) stackOnNarrow: boolean = false;

  /** Inserts a divider whenever the returned group key changes. */
  @Prop() rowGroup?: DataTableRowGrouper;
  /** Row actions rendered as trailing icon buttons. */
  @Prop() rowActions: DataTableRowAction[] | string = [];
  /** Enables full-row click and keyboard activation. */
  @Prop() rowClickable: boolean = true;
  /** Structural leading cell: blank by default, numbers, custom row slots, or none. */
  @Prop() rowGutter: DataTableRowGutter = 'blank';
  /** Numbering offset; invalid, negative or non-safe-integer values fall back to zero. */
  @Prop() rowNumberOffset: number = 0;
  /** Enables row selection checkboxes and selection state. */
  @Prop() selectable: boolean = false;
  @Prop({ mutable: true }) selectedKeys: DataTableKey[] = [];
  /** Enables sortable column headers. Columns can override this with their own sortable setting. */
  @Prop() sortable: boolean = false;
  /** `table` sorts locally; `external` only emits sort changes. */
  @Prop() sortMode: DataTableSortMode = 'table';
  @Prop({ mutable: true }) sortColumn?: string;
  @Prop({ mutable: true }) sortDirection?: DataTableSortDirection;
  @Prop() showToolbar: boolean = false;
  @Prop() toolbarTitle?: string;
  /** Accessible name for the grid; falls back to `toolbarTitle`, then "Data table". */
  @Prop({ attribute: 'aria-label' }) ariaLabel: string | null = null;
  @Prop() showSearch: boolean = false;
  @Prop() searchPlaceholder: string = 'Search...';
  @Prop({ mutable: true }) searchValue: string = '';

  /** Shows a loading state and suppresses row rendering while true. */
  @Prop() loading: boolean = false;

  /** Emitted when a non-interactive row area is clicked or activated with the keyboard. */
  @Event() qRowClick!: EventEmitter<QDataTableRowClickDetail>;

  @Event() qRowAction!: EventEmitter<QDataTableRowActionDetail>;

  @Event() qSelectionChange!: EventEmitter<QDataTableSelectionChangeDetail>;

  @Event() qSearch!: EventEmitter<string>;

  @Event() qSortChange!: EventEmitter<QDataTableSortChangeDetail>;

  @Element() host!: HTMLElement;

  private rowResizeObserver?: ResizeObserver;

  connectedCallback() {
    if (this.twoLineRows) this.observeRowSize();
  }

  componentDidRender() {
    if (!this.twoLineRows || !this.host.shadowRoot?.querySelector('.cell-text')) {
      this.rowResizeObserver?.disconnect();
      this.rowResizeObserver = undefined;
      return;
    }

    this.observeRowSize();
    this.updateCellOverflow();
  }

  private observeRowSize() {
    if (this.rowResizeObserver || !this.host.shadowRoot?.querySelector('.cell-text')) return;
    this.rowResizeObserver = new ResizeObserver(() => this.updateCellOverflow());
    this.rowResizeObserver.observe(this.host);
  }

  disconnectedCallback() {
    this.rowResizeObserver?.disconnect();
    this.rowResizeObserver = undefined;
  }

  private updateCellOverflow() {
    this.host.shadowRoot?.querySelectorAll<HTMLElement>('.cell-text').forEach(trigger => {
      const text = trigger.querySelector<HTMLElement>('.cell-text-value');
      const overflowing = !!text && (text.scrollHeight > text.clientHeight || text.scrollWidth > text.clientWidth);
      trigger.tabIndex = overflowing ? 0 : -1;
      trigger.toggleAttribute('data-overflow', overflowing);
    });
  }

  private getParsedItems(): DataTableItem[] {
    return parseDataTableItems(this.items);
  }

  private getItemKey(item: DataTableItem, index: number): DataTableKey {
    return getItemKey(item, index, this.keyField);
  }

  private getSelectedItems(items = this.getParsedItems(), selectedKeys = new Set(this.selectedKeys || [])): DataTableItem[] {
    return getSelectedItems(items, selectedKeys, this.keyField);
  }

  private handleSelectionKeyToggle(key: DataTableKey) {
    this.selectedKeys = toggleSelectedKey(this.selectedKeys, key);
    this.emitSelectionChange();
  }

  private handleSelectAllChange(event: Event) {
    const checkbox = event.target as HTMLInputElement;
    const isChecked = checkbox.checked;

    if (isChecked) {
      const items = this.getParsedItems();
      this.selectedKeys = getAllItemKeys(items, this.keyField);
    } else {
      this.selectedKeys = [];
    }
    this.emitSelectionChange();
  }

  private handleRowCheckboxChange(item: DataTableItem, index: number, event: Event) {
    event.stopPropagation();
    this.handleSelectionKeyToggle(this.getItemKey(item, index));
  }

  private emitSelectionChange() {
    const currentKeys = this.selectedKeys || [];
    this.qSelectionChange.emit({
      selectedKeys: [...currentKeys],
      selectedItems: this.getSelectedItems(this.getParsedItems(), new Set(currentKeys)),
    });
  }

  private handleRowClick(item: DataTableItem, index: number, event: MouseEvent) {
    if (!this.rowClickable) return;
    if (isInteractiveDataTableTarget(event)) return;

    this.qRowClick.emit({
      item,
      index,
      originalEvent: event,
    });
  }

  private handleRowAction(item: DataTableItem, index: number, action: DataTableRowAction, event: MouseEvent) {
    event.stopPropagation();
    this.qRowAction.emit({
      action,
      item,
      index,
      originalEvent: event,
    });
  }

  private handleSearchInput = (event: CustomEvent<string>) => {
    this.searchValue = event.detail;
    this.qSearch.emit(this.searchValue);
  };

  private handleSortToggle = (column: TableColumn) => {
    const nextDirection = this.getNextSortDirection(column.key);

    this.sortColumn = nextDirection ? column.key : undefined;
    this.sortDirection = nextDirection;
    this.qSortChange.emit({
      columnKey: this.sortColumn,
      direction: this.sortDirection,
    });
  };

  private getNextSortDirection(columnKey: string): DataTableSortDirection | undefined {
    if (this.sortColumn !== columnKey) return 'asc';
    if (this.sortDirection === 'asc') return 'desc';
    if (this.sortDirection === 'desc') return undefined;
    return 'asc';
  }

  private handleRowKeyDown(item: DataTableItem, index: number, event: KeyboardEvent) {
    if (!this.rowClickable) return;
    if (isInteractiveDataTableTarget(event)) return;

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.qRowClick.emit({
        item,
        index,
        originalEvent: event,
      });

      if (this.selectable) {
        this.handleSelectionKeyToggle(this.getItemKey(item, index));
      }
    }
  }

  private renderCell(item: DataTableItem, column: TableColumn) {
    return renderDataTableCell(item, column, error => {
      console.error('QDataTable: Render function failed', error);
    });
  }

  render() {
    const model = getDataTableModel({
      columns: this.columns,
      items: this.items,
      rowActions: this.rowActions,
      rowClickable: this.rowClickable,
      rowGutter: this.rowGutter,
      rowNumberOffset: this.rowNumberOffset,
      rowGroup: this.rowGroup,
      selectedKeys: this.selectedKeys,
      selectable: this.selectable,
      keyField: this.keyField,
      sortable: this.sortable,
      sortMode: this.sortMode,
      sortColumn: this.sortColumn,
      sortDirection: this.sortDirection,
    });

    // Keep interactive headers and structural cells visible in a conventional grid.
    const canStack = this.stackOnNarrow
      && !this.twoLineRows
      && !model.selectable
      && !model.rowActions.length
      && (model.rowGutter === 'none' || model.rowGutter === 'blank')
      && !model.columns.some(({ column }) => isDataTableColumnSortable(column, model.sortable));

    return (
      <div
        class={{ 'table-container': true, 'can-stack': canStack }}
        role="grid"
        aria-label={this.ariaLabel?.trim() || this.toolbarTitle?.trim() || 'Data table'}
      >
        {renderDataTableToolbar({
          showToolbar: this.showToolbar,
          toolbarTitle: this.toolbarTitle,
          showSearch: this.showSearch,
          searchPlaceholder: this.searchPlaceholder,
          searchValue: this.searchValue,
          onSearchInput: this.handleSearchInput,
        })}
        <div class="table-scroll-area">
          <table class="table-el" style={this.twoLineRows ? { '--q-table-action-count': String(model.rowActions.length) } : undefined}>
            {renderDataTableHead({
              model,
              onSelectAllChange: event => this.handleSelectAllChange(event),
              onSortToggle: column => this.handleSortToggle(column),
            })}
            {renderDataTableBody({
              model,
              loading: this.loading,
              twoLineRows: this.twoLineRows,
              canStack,
              onRowClick: (item, index, event) => this.handleRowClick(item, index, event),
              onRowKeyDown: (item, index, event) => this.handleRowKeyDown(item, index, event),
              onRowCheckboxChange: (item, index, event) => this.handleRowCheckboxChange(item, index, event),
              onRowAction: (item, index, action, event) => this.handleRowAction(item, index, action, event),
              renderCell: (item, column) => this.renderCell(item, column),
            })}
          </table>
        </div>
        <slot name="footer" />
      </div>
    );
  }
}
