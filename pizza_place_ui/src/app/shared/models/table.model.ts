export interface NzTableConfig {  
  singleActions: string[];
  bulkActions?: string[];
  columnCSV?: string[];
  inputColumns? : any[];
  showSelect?: boolean;
  showSort?: boolean;
  showExport?: boolean;
}

export interface NzCardConfig {  
  singleActions: string[];
  columnCSV?: string[];
  inputColumns? : any[];
  showExport?: boolean;
  showSort?: boolean;
}
