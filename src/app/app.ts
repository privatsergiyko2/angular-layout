import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Header} from './components/header/header';
import {Hero} from './components/hero/hero';
import {Goals} from './components/goals/goals';
import {Advantages} from './components/advantages/advantages';
import {Spaces} from './components/spaces/spaces';
import {Footer} from './components/footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Hero, Goals, Advantages, Spaces, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('q-space-project');
}
