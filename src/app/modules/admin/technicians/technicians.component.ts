import { Component, computed, EventEmitter, Input, Output, signal, TemplateRef } from '@angular/core';
import {
  createAngularTable,
  getCoreRowModel,
  ColumnDef,
  FlexRenderDirective,
  createColumnHelper,
  FlexRenderComponent,
  flexRenderComponent
} from '@tanstack/angular-table';
import { EditComponent } from '../../../util/icons/edit/edit.component';
import { DeleteComponent } from '../../../util/icons/delete/delete.component';
import { ViewComponent } from '../../../util/icons/view/view.component';
import { ModalComponent } from '../../../components/modal/modal.component';
import { TakeActionOnStaffComponent } from '../../../shared/take-action-on-staff/take-action-on-staff.component';
import { ViewInfoComponent } from '../../../shared/view-info/view-info.component';
import { LabelComponent } from '../../../components/controls/label/label.component';
import { LoaderComponent } from '../../../components/loader/loader.component';

// 1. Define your data structure
type Person = { firstName: string; lastName: string; age: number, gender: string };

const columnHelper = createColumnHelper<any>();

@Component({
  selector: 'app-technicians',
  standalone: true,
  imports: [FlexRenderDirective, ModalComponent, LoaderComponent, TakeActionOnStaffComponent, ViewInfoComponent, LabelComponent], // Import necessary modules
  templateUrl: './technicians.component.html',
  styleUrl: './technicians.component.scss'
})
export class TechniciansComponent {

  PageTitle = signal<string>('Technicians')

}


