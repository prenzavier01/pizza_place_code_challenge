import { Component, inject, OnInit, signal, ChangeDetectionStrategy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AppService } from '@core/services/app-service/app-service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class App implements OnInit {
  protected readonly title = signal('pizza_place_ui');
  protected isLoading = signal<boolean>(false);
  
  private appService = inject(AppService);

  ngOnInit(): void {
    this.appService.getLoading().subscribe((isLoading) => {
      this.isLoading.set(isLoading);
    });
  }
}
