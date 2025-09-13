import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Login } from './pages/login/login';
import { Producto } from './pages/producto/producto';
import { productogGuard } from './guards/productog-guard';
import { Registro } from './pages/registro/registro';

export const routes: Routes = [
    { path: "home", component: Home },
    { path: "login", component: Login },
    { path: "registro", component: Registro },
    { path: "producto", component: Producto, canActivate: [productogGuard] },


    { path: "", redirectTo: "home", pathMatch: "full" }
];
