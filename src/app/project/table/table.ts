import { CommonModule } from '@angular/common';
import { Component, model, OnInit } from '@angular/core';
import { TreeNode } from 'primeng/api';
import { TreeTableModule } from 'primeng/treetable';
import { AccordionModule } from 'primeng/accordion';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { OverlayBadgeModule } from 'primeng/overlaybadge';
import { CarouselModule } from 'primeng/carousel';
import { Tooltip } from 'primeng/tooltip';
import { DividerModule } from 'primeng/divider';
import { FieldsetModule } from 'primeng/fieldset';
import { StepperModule } from 'primeng/stepper';
import { InputTextModule } from 'primeng/inputtext';
import { ToggleButton } from 'primeng/togglebutton';
import { IconField } from 'primeng/iconfield';
import { InputIcon } from 'primeng/inputicon';
import { FormsModule } from '@angular/forms';
import { PasswordModule } from 'primeng/password';
import { ToastModule } from 'primeng/toast';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { DrawerModule } from 'primeng/drawer';
import { ConfirmPopupModule } from 'primeng/confirmpopup';
import { FileUpload } from 'primeng/fileupload';
import { HttpClient, HttpEvent, provideHttpClient } from '@angular/common/http';
//import { Carousel } from 'primeng/carousel';
// import { ProductService } from '@/service/productservice';
//import { PhotoService } from '@/service/photoservice';
import { ImageCompareModule } from 'primeng/imagecompare';
import { PanelModule } from 'primeng/panel';
import { Ripple } from 'primeng/ripple';
import { BlockUI } from 'primeng/blockui';
import { Chip } from 'primeng/chip';
import { AutoFocusModule } from 'primeng/autofocus';
import { MeterGroup } from 'primeng/metergroup';
import { ProductService } from '@/service/productservice';

interface Column {
  field: string;
  header: string;
}
interface UploadEvent {
  originalEvent: HttpEvent<any>;
  files: File[];
}

@Component({
  selector: 'app-table',
  imports: [
    ImageCompareModule,
    FileUpload,MeterGroup,
    PanelModule,
    Ripple,
    BlockUI,
    InputTextModule,
    Chip, CarouselModule,
    AutoFocusModule,
    // Tooltip,
    DrawerModule,
    ConfirmDialog,
    ToastModule,
    ConfirmPopupModule,
    // IconField,
    // InputIcon,
    PasswordModule,
    FormsModule,
    ToggleButton,
    InputTextModule,
    StepperModule,
    DividerModule,
    FieldsetModule,
    CardModule,
    TreeTableModule,
    CommonModule,
    AccordionModule,
    ButtonModule,
    OverlayBadgeModule,
  ],
  templateUrl: './table.html',
  styleUrl: './table.css',
  providers: [ConfirmationService, MessageService,ProductService],
})
export class Table implements OnInit {
      products: Product[] | undefined;

  activeIndex: number | undefined = 0;
  active: any;
  visible: boolean = false;
  uploadedFiles: any[] = [];
  constructor(
    private http: HttpClient,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  activeIndexChange(index: number) {
    this.activeIndex = index;
  }
  files!: TreeNode[];
  images = model([]);
  cols!: Column[];
  blockedPanel: boolean = false;
  // products: Product[] | undefined;
 value = [
        { label: 'Apps', color1: '#34d399', color2: '#fbbf24', value: 50, icon: 'pi pi-table' },
        { label: 'Messages', color1: '#fbbf24', color2: '#60a5fa', value: 15, icon: 'pi pi-inbox' },
        { label: 'Media', color1: '#60a5fa', color2: '#c084fc', value: 20, icon: 'pi pi-image' },
        { label: 'System', color1: '#c084fc', color2: '#c084fc', value: 10, icon: 'pi pi-cog' }
    ];
  responsiveOptions: any[] | undefined;
  ngOnInit() {
    // this.productService.getProductsSmall().then(data => {
    //         this.products = data.slice(0, 9);
    //     });
    //  this.photoService.getImages().then((images: never[]) => this.images.set(images));

    this.responsiveOptions = [
      {
        breakpoint: '1400px',
        numVisible: 2,
        numScroll: 1,
      },
      {
        breakpoint: '1199px',
        numVisible: 3,
        numScroll: 1,
      },
      {
        breakpoint: '767px',
        numVisible: 2,
        numScroll: 1,
      },
      {
        breakpoint: '575px',
        numVisible: 1,
        numScroll: 1,
      },
    ];

    this.files = [];
    for (let i = 0; i < 50; i++) {
      let node = {
        data: {
          name: 'Item ' + i,
          size: Math.floor(Math.random() * 1000) + 1 + 'kb',
          type: 'Type ' + i,
        },
        children: [
          {
            data: {
              name: 'ItemChild ' + i + ' - 0',
              size: Math.floor(Math.random() * 1000) + 1 + 'kb',
              type: 'Type ' + i,
            },
          },
        ],
      };
      this.files.push(node);
    }
    this.cols = [
      { field: 'name', header: 'Name' },
      { field: 'size', header: 'Size' },
      { field: 'type', header: 'Type' },
    ];
  }

  activeStep: number = 1;

  name: string | undefined = '';

  email: string | undefined = '';

  password1: string | undefined = '';

  option1: boolean | undefined = false;

  option2: boolean | undefined = false;

  option3: boolean | undefined = false;

  option4: boolean | undefined = false;

  option5: boolean | undefined = false;

  option6: boolean | undefined = false;

  option7: boolean | undefined = false;

  option8: boolean | undefined = false;

  option9: boolean | undefined = false;

  option10: boolean | undefined = false;

  confirm1(event: Event) {
    this.confirmationService.confirm({
      target: event.currentTarget as EventTarget,
      message: 'Are you sure you want to proceed?',
      icon: 'pi pi-exclamation-triangle',
      rejectButtonProps: {
        label: 'Cancel',
        severity: 'secondary',
        outlined: true,
      },
      acceptButtonProps: {
        label: 'Save',
      },
      accept: () => {
        this.messageService.add({
          severity: 'info',
          summary: 'Confirmed',
          detail: `You have accepted ${this.name},${this.email}`,
          life: 3000,
        });
      },
      reject: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Rejected',
          detail: 'You have rejected',
          life: 3000,
        });
      },
    });
  }

  confirm2(event: Event) {
    this.confirmationService.confirm({
      target: event.currentTarget as EventTarget,
      message: 'Do you want to delete this record?',
      icon: 'pi pi-info-circle',
      rejectButtonProps: {
        label: 'Cancel',
        severity: 'secondary',
        outlined: true,
      },
      acceptButtonProps: {
        label: 'Delete',
        severity: 'danger',
      },
      accept: () => {
        this.messageService.add({
          severity: 'info',
          summary: 'Confirmed',
          detail: 'Record deleted',
          life: 3000,
        });
      },
      reject: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Rejected',
          detail: 'You have rejected',
          life: 3000,
        });
      },
    });
  }

  onUpload(event: UploadEvent) {
    this.messageService.add({
      severity: 'info',
      summary: 'Success',
      detail: 'File Uploaded with Basic Mode',
    });
  }

  // getSeverity(status: string) {
  //     switch (status) {
  //         case 'INSTOCK':
  //             return 'success';
  //         case 'LOWSTOCK':
  //             return 'warn';
  //         case 'OUTOFSTOCK':
  //             return 'danger';
  //     }
  // }
}
