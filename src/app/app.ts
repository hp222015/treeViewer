import { Component, signal } from '@angular/core';
import { Tree } from './components/tree/tree';

@Component({
  selector: 'app-root',
  imports: [Tree],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('treeViewer');
}