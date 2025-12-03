import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ClientLandingComponent } from './client-landing/client-landing.component';
import { ProductCardComponent } from '../../core/components/product-card/product-card.component';

const routes: Routes = [
  { path: '', component: ClientLandingComponent },
  { path: 'category/:id', component: ClientLandingComponent }, // Placeholder
  { path: 'product/:id', component: ClientLandingComponent }, // Placeholder
  { path: 'purchase', component: ClientLandingComponent } // Placeholder
];

@NgModule({
  declarations: [ClientLandingComponent, ProductCardComponent],
  imports: [
    CommonModule, 
    RouterModule.forChild(routes)
  ],
  exports: [ClientLandingComponent]
})
export class ClientModule { }
