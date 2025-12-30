import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { registerLocaleData } from '@angular/common';
import localfr from '@angular/common/locales/fr';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { Loadingpage1Component } from './loadingpage1/loadingpage1.component';
import { HomepageComponent } from './homepage/homepage.component';
import { FormsignupComponent } from './formsignup/formsignup.component';
import { FormconnectComponent } from './formconnect/formconnect.component';
import { Chats } from './chats/chats';
// import { VehicleTrackerComponent } from './vehicle-tracker/vehicle-tracker.component';

registerLocaleData(localfr, 'fr');

@NgModule({
  declarations: [
    AppComponent,
    Loadingpage1Component,
    HomepageComponent,
    FormsignupComponent,
    FormconnectComponent,
    Chats,
    // VehicleTrackerComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [
    provideClientHydration()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
