import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { AdminComponent } from './components/admin/admin.component';
import { DashboardComponent } from './components/admin/dashboard/dashboard.component';
import { AuthComponent } from './components/auth/auth.component';
import { LoginComponent } from './components/auth/login/login.component';
import { RegisterComponent } from './components/auth/register/register.component';
import { VehicleComponent } from './components/vehicle/vehicle.component';
import { OrderComponent } from './components/order/orders.component';
import { UsersComponent } from './components/users/users.component';
import { CustomersComponent } from './components/customers/customers.component';
import { SettingsComponent } from './components/settings/settings.component';
import { LogoutComponent } from './components/logout/logout.component';
import { CategoryComponent } from './components/category/category.component';
import { CustomerVehiclesComponent } from './components/customer-vehicles/customer-vehicles.component';
import { adminGuard } from './security-config/admin.guard';
import { VehicleDetailsComponent } from './components/vehicle-details/vehicle-details.component';
import { BookingComponent } from './components/home/booking/booking.component';
import { AboutComponent } from './components/about/about.component';
import { ContactComponent } from './contact/contact.component';
import { PricingComponent } from './pricing/pricing.component';
import { ServicesComponent } from './service/service.component';
import { AppComponent } from './app.component';
import { MyProfileComponent } from './components/home/my-profile/my-profile.component';
import { MyBookingsComponent } from './components/home/MyBooking/MyBooking.component';

export const routes: Routes = [
    {
        path: '', component: AuthComponent, children: [
            { path: '', redirectTo: 'login', pathMatch: 'full' },
            { path: 'login', component: LoginComponent },
            { path: 'register', component: RegisterComponent },
            { path: 'about', component: AboutComponent },
            { path: 'service', component: ServicesComponent },
            { path: 'pricing', component: PricingComponent },
            { path: 'contact', component: ContactComponent }
        ]
    },
    { path: 'home', component: HomeComponent },

    {
        path: 'my-bookings',
        component: MyBookingsComponent
    },
    {
        path: 'my-profile',
        component: MyProfileComponent
    },
    

    {
        path: 'bookings/:vehicleId', component: BookingComponent
    },
    {
        path: 'admin', component: AdminComponent, children: [
            { path: '', component: DashboardComponent },
            { path: 'dashboard', component: DashboardComponent },
            { path: 'vehicle', component: VehicleComponent },
            { path: 'category', component: CategoryComponent },
            { path: 'orders', component: OrderComponent },
            { path: 'users', component: UsersComponent },
            { path: 'customers', component: CustomersComponent },
            { path: 'settings', component: SettingsComponent },
            { path: 'logout', component: LogoutComponent }
        ], canActivate: [adminGuard]
    }
];
