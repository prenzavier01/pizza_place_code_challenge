import { SelectionModel } from '@angular/cdk/collections';
import { AfterContentInit, Component, ContentChildren, EventEmitter, inject, Input, Output, QueryList, TemplateRef } from '@angular/core';
import { NamedTemplateDirective } from '@shared/directives/named-template.directive';
import { ngZorroModules } from '@shared/imports/ngzorro.import';
import { TableColumnsComponent } from './table-columns-component/table-columns-component';
import { NzTableConfig } from '@shared/models/table.model';
import { CommonModule, UpperCasePipe } from '@angular/common';
import { TableFiltersComponent } from './table-filters-component/table-filters-component';
import { NzPlacementType } from 'ng-zorro-antd/dropdown';
import { distinctUntilChanged, debounceTime, BehaviorSubject } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { AppService } from '@core/services/app-service/app-service';

type ColumnKeyPair = Record<string, string>;

type CellTemplatePair = Record<string, TemplateRef<any>>;

interface TableRow {
  _id: string;
  [key: string]: any;
}

@Component({
  selector: 'app-table-component',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TableFiltersComponent,
    ...ngZorroModules,
    UpperCasePipe,
    
  ],
  templateUrl: './table-component.html',
  styleUrl: './table-component.scss',
})
export class TableComponent implements AfterContentInit {
  appService = inject(AppService);

  _selection = new SelectionModel<any>(true, []);

  columnKeys: string[] = [];
  columnKeyPairs!: ColumnKeyPair;
  columnSortDirections: ColumnKeyPair = {};
  searchColumns: string[] = [];

  _columns: any[] = [];
  allColumns: any = [];
  searchableColumns: string[] = [];
  sortableColumns: string[] = [];
  _tableSort = 'asc';
  _dataCount = 0;

  filter$ = new BehaviorSubject<ColumnKeyPair>({});

  expand?: TemplateRef<any>;
  expandedElement: any | null;
  _expandedElements: TableRow[] = [];
  expandSet = new Set<number>();
  _editForm: Record<string, string | any[]> = {};
  
  footer?: TemplateRef<any>;

  templateObj: CellTemplatePair = {};
  templateSearchObj: CellTemplatePair = {};

  checked = false;
  searchValue: any = {};
  bottomRightPosition: NzPlacementType = 'bottomRight';

  @ContentChildren(NamedTemplateDirective)
  templates?: QueryList<NamedTemplateDirective>;
  @ContentChildren(TableColumnsComponent)
  tableColumns!: QueryList<TableColumnsComponent>;

  isAllCheckDisabled = false;
  isAllEditDisabled = false;
  isAllChangeDisabled = false;
  isAllDeleteDisabled = false;

  _dataSource: any = [];
  @Input() config: NzTableConfig = {
    singleActions: [],
    bulkActions: [],
    columnCSV: [],
    inputColumns: [],
    showSelect: false,
    showSort: false,
    showExport: false
  };
  @Input() set dataSource(dataList: any) {
    if (dataList) {
      this._selection.clear();
      this._dataSource = dataList;
      let checkDisabledCount = 0;
      let editDisabledCount = 0;
      let changeDisabledCount = 0;
      let deleteDisabledCount = 0;
      dataList.map((item: any) => {
        if (item.checkDisabled) {
          checkDisabledCount++;
        }
        if (item.editDisabled) {
          editDisabledCount++;
        }
        if (item.changeDisabled) {
          changeDisabledCount++;
        }
        if (item.deleteDisabled) {
          deleteDisabledCount++;
        }
      })
      if (dataList.length == checkDisabledCount) {
        this.isAllCheckDisabled = true;
      }
      if (dataList.length == editDisabledCount) {
        this.isAllEditDisabled = true;
      }
      if (dataList.length == changeDisabledCount) {
        this.isAllChangeDisabled = true;
      }
      if (dataList.length == deleteDisabledCount) {
        this.isAllDeleteDisabled = true;
      }
      this.checkPages();  
      if (this.offset && this.offset == 0){
        this.pageIndex = 0;
        this.pageKeys = [this.pageIndex + 1, this.pageIndex + 2, this.pageIndex + 3]; 
      }  
    }
  }
  @Input() offset? = 0;

  @Output() emitFilter: EventEmitter<any> = new EventEmitter<any>();
  @Output() emitSort: EventEmitter<any> = new EventEmitter<any>();
  @Output() emitExport: EventEmitter<any> = new EventEmitter<any>();
  @Output() emitSingleAction: EventEmitter<any> = new EventEmitter<any>();
  @Output() emitBulkAction: EventEmitter<any> = new EventEmitter<any>();
  @Output() emitSelect: EventEmitter<any> = new EventEmitter<any>();
  @Output() emitPageChange: EventEmitter<any> = new EventEmitter<any>();  

  ngAfterContentInit(): void {
    this.appService.getRowCount().subscribe({
      next: response => {
        this._dataCount = response;
      }
    })
    this.buildColumns();
  }

  buildColumns() {
    this.allColumns = [];
    this.searchableColumns = [];
    this.sortableColumns = [];
    this.columnKeyPairs = {};
    this.columnKeys = [];
    if (this.config.showSelect) {
      this.pushIfNotExist(this.columnKeys, '_select');
    }

    this.tableColumns.forEach((column: any) => {
      this.addColumn(column);
    });

    setTimeout(() => {
      if (this.config.inputColumns && this.config.inputColumns.length > 0) {
        this.config.inputColumns.forEach((column: any) => {
          const col: any = {
            name: column.columnProperty,
            value: column.columnName,
            editable: true
          }
          this.addColumn(col);
        });
      }
      if (this.config.singleActions.length > 0) {
        this.pushIfNotExist(this.columnKeys, '_actions');
      }
    }, 1000);

    this.searchColumns = this.columnKeys.map((key) => (key !== '_select' && key !== '_actions') ? `search-${key}` : key);

    this.templates?.forEach((tmpl: any) => {
      if (tmpl.name === 'expand') {
        this.expand = tmpl.template;
      }
      if (tmpl.name === 'footer') {
        this.footer = tmpl.template;
      }
      else {
        this.templateObj[tmpl.name] = tmpl.template;
      }
    });

    Object.keys(this.columnKeys).forEach((key: string) => {
      this.searchValue[key] = '';
    })
  }

  addColumn(col: TableColumnsComponent) {
    this.pushIfNotExist(this.columnKeys, col.name);
    this.columnKeyPairs[col.name] = col.value;
    this._columns.find((clmn) => clmn.name === col.name) === undefined &&
      this._columns.push(col);
    this.columnSortDirections[col.name] = '';
    if (col.editable) {
      this._editForm[col.name] = '';
    }
  }

  private pushIfNotExist(arr: string[], element: string) {
    !arr.includes(element) && arr.push(element);
    return arr;
  }

  getColumn(columnName: string) {
    return this._columns.find((col: any) => col.name === columnName);
  }

  onExpandChange(id: number, checked: boolean): void {
    if (checked) {
      this.expandSet.add(id);
    } else {
      this.expandSet.delete(id);
    }
  }

  isEditable(key: string) {
    if (this.config.inputColumns && this.config.inputColumns.length > 0) {
      return this.config.inputColumns.find((column: any) => column.columnProperty === key);
    }
    else {
      return false;
    }
  }

  // SELECTION
  isAllSelected() {
    const numSelected = this._selection.selected.length;
    const numRows = this._dataSource.length | 0;
    return numSelected === numRows;
  }

  masterToggle() {
    if (this.isAllSelected() || this._selection.hasValue()) {
      this._selection.clear();
      this.emitSelect.emit(this._selection.selected);
      return;
    }

    this._selection.select(...this._dataSource.filter((x: any) => !x.checkDisabled));
    this.emitSelect.emit(this._selection.selected);
  }

  toggleSelectRow(row: any) {
    this._selection.toggle(row);
    this.emitSelect.emit(this._selection.selected);
  }

  // SEARCH
  isSearchable(key: string) {
    let searchable = false;
    if (this.searchableColumns.length !== 0) {
      this.searchableColumns.forEach((column: string) => {
        if (column === key) {
          searchable = true;
        }
      })
    }
    else {
      searchable = this.searchColumns.includes(`search-${key}`);
    }
    return searchable;
  }

  // FILTER 
  filterTableData(column: string, value: string) {
    if (column !== '_select' && column !== '_actions') {
      this.filter$.pipe(
        distinctUntilChanged((a, b) => JSON.stringify(a) === JSON.stringify(b)),
        debounceTime(200)
      )
        .subscribe({
          next: () => {
            const filters = this.filter$.value;
            filters[column] = value;
            if (column == 'dateCreated') {
              filters['startdateCreated'] = value[0];
              filters['enddateCreated'] = value[1];
              delete filters['dateCreated'];
              if (!value[0] || !value[1]) {
                delete filters['startdateCreated'];
                delete filters['enddateCreated'];
              }
            }
            if (column == 'dateUpdated') {
              filters['startdateUpdated'] = value[0];
              filters['enddateUpdated'] = value[1];
              delete filters['dateUpdated'];
              if (!value[0] || !value[1]) {
                delete filters['startdateUpdated'];
                delete filters['enddateUpdated'];
              }
            }
            if (column == 'dueDate') {
              filters['startdueDate'] = value[0];
              filters['enddueDate'] = value[1];
              delete filters['dueDate'];
              if (!value[0] || !value[1]) {
                delete filters['startdueDate'];
                delete filters['enddueDate'];
              }
            }
            if (filters[column] == '') {
              delete filters[column];
            }
            this.filter$.next(filters);
            this.emitFilter.emit(filters);
          }
        })
    }
  }

  // SORT
  activeSortKey = '';
  activeSortDir = '';
  sortKey(column: string, direction: string) {
    if (this.activeSortKey == column && this.activeSortDir == direction) {
      this.activeSortKey = '';
      this.activeSortDir = '';
    }
    else {
      this.activeSortKey = column;
      this.activeSortDir = direction;
    }
    this.emitSort.emit({ sortBy: this.activeSortKey, sortDir: this.activeSortDir });
  }

  activeSort(column: string, direction: string) {
    return this.activeSortKey == column && this.activeSortDir == direction;
  }

  sortData() {
    if (this._tableSort == 'asc') {
      this._tableSort = 'desc';
    }
    else {
      this._tableSort = 'asc';
    }
    this.emitSort.emit(this._tableSort);
  }

  // ACTIONS
  doSingleAction(action: string, row: any) {
    this.emitSingleAction.emit({
      action,
      data: row
    });
  }

  doBulkAction(action: string) {
    this.emitBulkAction.emit({
      action,
      data: this._selection.selected
    });
    this._selection.clear();
  }

  // EXPORT
  exportData(type: string) {
    const values: any = [];
    this._dataSource.forEach((item: any) => {
      const newItem: any = [];
      this.columnKeys.filter((column: any) => column !== '_select' && column !== '_actions').forEach((key: any) => {
        newItem.push(this.toExportObject(key, item[key]));
      })
      values.push(newItem);
    })
    const dataSend = {
      type,
      headers: this._columns.map((col: any) => col.value),
      values
    }
    this.emitExport.emit(dataSend);
  }

  toExportObject(column: any, value: any) {
    if (typeof value == 'object') {
      let str = '';
      if (value.length > 1) {
        value.forEach((val: any, index: number) => {
          str += val + (index == (value.length - 1) ? '' : ';')
        });
      }
      else {
        str = value[0]
      }
      return str;
    }
    else {
      return value;
    }
  }

  
  pageSize = '10';
  pageIndex = 0;
  pageLast = 0;
  pages = 0;
  pageKeys = [1,2,3];

  checkPages(){
    const pageCheck = this._dataCount/parseInt(this.pageSize);

    if (Math.ceil(pageCheck) == Math.floor(pageCheck) && this._dataCount == parseInt(this.pageSize)){
      this.pages = 0;
      this.pageIndex = 0;
    }
    else{
      this.pages = Math.floor(this._dataCount/parseInt(this.pageSize));
    }

    if (Math.ceil(pageCheck) == Math.floor(pageCheck)){
      this.pageLast = (this.pages - 1) * parseInt(this.pageSize);
    }
    else {      
      this.pageLast = this.pages * parseInt(this.pageSize);
    }
    if (this.pages == 0){
      this.pageKeys = [1];
    }
    else if (this.pages == 1){
      this.pageKeys = [1, 2];
    }
    else {
      if (this.pages > 1 && this.pageIndex == 0){
        this.pageKeys = [1,2,3];
      }
    }
  }

  first(){
    this.pageIndex = 0;    
    this.pageKeys = [this.pageIndex + 1, this.pageIndex + 2, this.pageIndex + 3];  
    this.emitPageChange.emit({limit: this.pageSize, offset: this.pageIndex});
  }

  previous(){
    this.pageIndex -= 1;
    if (this.pageIndex >= 2){
      this.pageKeys = [this.pageIndex, this.pageIndex + 1, this.pageIndex + 2];
    }
    this.emitPageChange.emit({limit: this.pageSize, offset: this.pageIndex * parseInt(this.pageSize)});
  }

  next(){
    this.pageIndex += 1;
    if (this.pageIndex == this.pages){
      this.pageKeys = [this.pageIndex - 1, this.pageIndex, this.pageIndex + 1];
    }
    else{
      this.pageKeys = [this.pageIndex, this.pageIndex + 1, this.pageIndex + 2];  
    }
    this.emitPageChange.emit({limit: this.pageSize, offset: this.pageIndex * parseInt(this.pageSize)});
  }

  last(){
    this.pageIndex = this.pageLast / parseInt(this.pageSize);    
    this.pageKeys = [this.pageIndex - 1, this.pageIndex, this.pageIndex + 1];
    this.emitPageChange.emit({limit: this.pageSize, offset: this.pageIndex * parseInt(this.pageSize)});
  }

  jump(page: number){
    this.pageIndex = page - 1;
    if (this.pageIndex == this.pages){
      this.pageKeys = [this.pageIndex - 1, this.pageIndex, this.pageIndex + 1];
    }
    else{
      this.pageKeys = [this.pageIndex, this.pageIndex + 1, this.pageIndex + 2];  
    }
    this.emitPageChange.emit({limit: this.pageSize, offset: this.pageIndex * parseInt(this.pageSize)});
  }

  changePageSize(){
    this.pageIndex = 0;
    this.emitPageChange.emit({limit: this.pageSize, offset: this.pageIndex});
  }
}
