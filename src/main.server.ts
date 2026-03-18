import { AppComponent } from './app/app.component';
import { config } from './app/app.config.server';
import { bootstrapApplication, BootstrapContext } from '@angular/platform-browser';

export default (context: BootstrapContext) => bootstrapApplication(AppComponent, config, context);
