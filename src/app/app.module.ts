import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ToastrModule } from 'ngx-toastr';  // Import ngx-toastr
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AuthentificationComponent } from './authentification/authentification.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http'; 
import { AuthService } from './services/auth.service';
import { AboutComponent } from './about/about.component';
import { CategoryComponent } from './category/category.component';
import { ContactComponent } from './contact/contact.component';
import { JobDetailComponent } from './job-detail/job-detail.component';
import { JobListComponent } from './job-list/job-list.component';
import { TestimonialComponent } from './testimonial/testimonial.component';
import { ErrorComponent } from './error/error.component'; 
import { MessageService } from 'primeng/api';  // If you need MessageService, you can keep it
import { RouterModule } from '@angular/router';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AjouterOffreComponent } from './ajouter-offre/ajouter-offre.component';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { WelcomePageComponent } from './welcome-page/welcome-page.component';
import { ListerOffreComponent } from './lister-offre/lister-offre.component';
import { ModifierOffreComponent } from './modifier-offre/modifier-offre.component';
import { ToastModule } from 'primeng/toast'; // Import ToastModule

@NgModule({
  declarations: [
    AppComponent,
    AuthentificationComponent,
    AboutComponent,
    CategoryComponent,
    ContactComponent,
    JobDetailComponent,
    JobListComponent,
    TestimonialComponent,
    ErrorComponent,
    AjouterOffreComponent,
    ListerOffreComponent,
    WelcomePageComponent,
    ModifierOffreComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    RouterModule,
    FormsModule,
    HttpClientModule,
    ReactiveFormsModule,
    ToastrModule.forRoot(),  // Use ToastrModule from ngx-toastr
    BrowserAnimationsModule,
    MatSidenavModule,
    MatListModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    ReactiveFormsModule,
    ToastModule,
    BrowserAnimationsModule
  ],
  providers: [MessageService],  // MessageService is from PrimeNG, optional if you use it
  bootstrap: [AppComponent]
})
export class AppModule { }
