

import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Loadingpage1Component } from './loadingpage1/loadingpage1.component';
import { HomepageComponent } from './homepage/homepage.component';
// import { VehicleTrackerComponent } from './vehicle-tracker/vehicle-tracker.component';
const routes: Routes = [
  { path: '', component:Loadingpage1Component },
  { path: 'homepage', component: HomepageComponent },
  // { path: 'vehicle-tracker', component: HomepageComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }