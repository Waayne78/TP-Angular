import { Component } from '@angular/core';
import { ContactManager } from './components/contact-manager/contact-manager';

@Component({
  selector: 'app-root',
  imports: [ContactManager],
  template: '<app-contact-manager />',
})
export class App {}
