import { ChangeDetectorRef, Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Api } from '../api';

@Component({
  imports: [RouterLink],
  selector: 'app-spa',
  styleUrl: './spa.css',
  templateUrl: './spa.html',
})
export class Spa {

  product: any;
  id: any;
  constructor(private api_service: Api, private cdr:ChangeDetectorRef, private ar:ActivatedRoute) { }

  ngOnInit() {
    this.id=this.ar.snapshot.params['id'];
    this.api_service.getProductId(this.id).subscribe((res: any) => {
      this.product = res;
      this.cdr.detectChanges();
    });
  }

}
