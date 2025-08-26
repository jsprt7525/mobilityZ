import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ResolveGuard } from '../core/guards/resolver/resolve.guard';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'auth', //First screen to display on app initialize.
    pathMatch: 'full',
  },
  {
    path: 'auth',
    resolve: {
      info: ResolveGuard, //Resolver to fetch the basic information from api on application load.
    },
    loadChildren: () =>
      import('./../modules/authentication/authentication.module').then(
        (m) => m.AuthenticationModule
      ),
  },
  {
    path: 'main', //After login redirect to this route.
    loadChildren: () =>
      import('./../modules/layout/layout.module').then((m) => m.LayoutModule),
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class BaseRoutingModule {}
