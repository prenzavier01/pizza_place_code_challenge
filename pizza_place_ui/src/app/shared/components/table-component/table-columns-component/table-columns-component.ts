import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-table-columns-component',
  imports: [],
  templateUrl: './table-columns-component.html',
  styleUrl: './table-columns-component.scss',
})
export class TableColumnsComponent {  
  @Input() name = '';
  @Input() filter = '';
  @Input() sticky = '';
  @Input() value = '';
  @Input() options: any[] = [];
  @Input() editable = false;
  @Input() hide = false;
  @Input() isDefault = false;
  @Input() width = 'auto';
  active = true;
}
