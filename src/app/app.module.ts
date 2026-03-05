import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { AtelierAhmedBettaiebComponent } from './components/atelier-ahmed-bettaieb/atelier-ahmed-bettaieb.component';

@NgModule({
  declarations: [
    AppComponent,
    AtelierAhmedBettaiebComponent
  ],
  imports: [
    BrowserModule,
   
  HttpClientModule,
  FormsModule,
    AppRoutingModule
  ],
  providers: [
    provideClientHydration()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
