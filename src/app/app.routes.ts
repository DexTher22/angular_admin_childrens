import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ProductComponent } from './product/product.component';
import { AdminComponent } from './admin/admin.component';
import { AdminProductComponent } from './admin-product/admin-product.component';
import { AdminHomeComponent } from './admin-home/admin-home.component';
import { AdminUserComponent } from './admin-user/admin-user.component';

export const routes: Routes = [
    {path: '', component: HomeComponent},
    {path: 'home', component: HomeComponent},
    {path: 'product', component: ProductComponent},
    {path: 'admin', component: AdminComponent, children: [
        {path: 'home', component: AdminHomeComponent},
        {path: 'product', component: AdminProductComponent},
        {path: 'user', component: AdminUserComponent},
    ]},
];
