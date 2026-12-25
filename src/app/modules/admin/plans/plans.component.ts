import { Component, computed, signal, TemplateRef } from '@angular/core';
import {
  createAngularTable,
  getCoreRowModel,
  ColumnDef,
  FlexRenderDirective,
  createColumnHelper,
  flexRenderComponent
} from '@tanstack/angular-table';
import { ModalComponent } from '../../../components/modal/modal.component';
import { DeleteComponent } from '../../../util/icons/delete/delete.component';
import { EditComponent } from '../../../util/icons/edit/edit.component';
import { NgIcon } from '@ng-icons/core';
import { bootstrapPlusCircleFill } from '@ng-icons/bootstrap-icons';
import { WritePlanComponent } from './write-plan/write-plan.component';
import { RemoveComponent } from '../../../shared/remove/remove.component';

// 1. Define your data structure
type Person = { type: string }

const columnHelper = createColumnHelper<any>();

@Component({
  selector: 'app-plans',
  standalone: true,
  imports: [FlexRenderDirective, ModalComponent, NgIcon, WritePlanComponent, ModalComponent, RemoveComponent],
  templateUrl: './plans.component.html',
  styleUrl: './plans.component.scss'
})
export class PlansComponent {

  PageTitle = signal<string>('Plans')

}


