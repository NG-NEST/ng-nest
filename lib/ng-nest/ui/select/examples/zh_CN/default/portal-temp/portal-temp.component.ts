import { Component, inject, signal, TemplateRef, viewChild } from '@angular/core';
import { XSelectComponent } from '@ng-nest/ui/select';
import { FormsModule } from '@angular/forms';
import { XEmptyComponent } from '@ng-nest/ui/empty';
import { XDialogModule, XDialogService } from '@ng-nest/ui/dialog';
import { XButtonComponent } from '@ng-nest/ui/button';

@Component({
  selector: 'ex-portal-temp',
  imports: [FormsModule, XSelectComponent, XButtonComponent, XEmptyComponent, XDialogModule],
  templateUrl: './portal-temp.component.html',
  styleUrls: ['./portal-temp.component.scss']
})
export class ExPortalTempComponent {
  data1 = signal(['AAAA', 'BBBB', 'CCCC', 'DDDD', 'EEEE', 'FFFF', 'GGGG', 'HHHH', 'IIII', 'JJJJ']);
  data2 = signal(['AAAA', 'BBBB', 'CCCC', 'DDDD', 'EEEE', 'FFFF', 'GGGG', 'HHHH', 'IIII', 'JJJJ']);
  model1 = signal('');
  model2 = signal('');

  outsidePointerClosed = signal(true);

  searchResult = signal<string[]>(this.data2());

  dialog = inject(XDialogService);

  dialogTemp = viewChild<TemplateRef<any>>('dialogTemp');

  change(value: string) {
    console.log(value);
  }

  searchChange(value: string) {
    if (!value) {
      this.searchResult.set(this.data2());
    } else {
      this.searchResult.set(this.data2().filter((item) => item.toLowerCase().includes(value.toLowerCase())));
    }
  }
  showPortal1() {
    this.outsidePointerClosed.set(!this.outsidePointerClosed());
    const dialogRef = this.dialog.create(this.dialogTemp()!);
    dialogRef.afterClose.subscribe(() => {
      this.outsidePointerClosed.set(!this.outsidePointerClosed());
    });
  }
}
