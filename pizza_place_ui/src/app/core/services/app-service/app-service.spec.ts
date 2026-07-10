import { TestBed } from '@angular/core/testing';
import { AppService } from './app-service';
import { expect, describe, it, beforeEach, afterEach } from 'vitest';

describe('AppService', () => {
  let service: AppService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [AppService]
    });
    service = TestBed.inject(AppService);
  });

  afterEach(() => {
    TestBed.resetTestingModule();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should initialize sidebarCollapsed$ as BehaviorSubject', () => {
    expect(service.sidebarCollapsed$).toBeTruthy();
  });

  it('should have initial value of false for sidebarCollapsed$', async () => {
    await new Promise<void>((resolve) => {
      service.sidebarCollapsed$.subscribe(value => {
        expect(value).toBe(false);
        resolve();
      });
    });
  });

  it('should set sidebar collapsed state to true', async () => {
    await new Promise<void>((resolve) => {
      service.setSidebarCollapsed(true);
      service.sidebarCollapsed$.subscribe(value => {
        expect(value).toBe(true);
        resolve();
      });
    });
  });

  it('should set sidebar collapsed state to false', async () => {
    await new Promise<void>((resolve) => {
      service.setSidebarCollapsed(true);
      service.setSidebarCollapsed(false);
      service.sidebarCollapsed$.subscribe(value => {
        expect(value).toBe(false);
        resolve();
      });
    });
  });

  it('should return observable from getSidebarCollapsed', () => {
    const observable = service.getSidebarCollapsed();
    expect(observable).toBeTruthy();
  });

  it('should emit new values when setSidebarCollapsed is called', async () => {
    const values: boolean[] = [];
    service.getSidebarCollapsed().subscribe(value => {
      values.push(value);
    });

    service.setSidebarCollapsed(true);
    service.setSidebarCollapsed(false);
    service.setSidebarCollapsed(true);

    await new Promise(resolve => setTimeout(resolve, 100));

    expect(values.length).toBeGreaterThan(0);
    expect(values[values.length - 1]).toBe(true);
  });

  it('should maintain sidebar state across multiple subscriptions', async () => {
    await new Promise<void>((resolve) => {
      service.setSidebarCollapsed(true);

      let subscription1Done = false;
      let subscription2Done = false;

      service.getSidebarCollapsed().subscribe(value => {
        expect(value).toBe(true);
        subscription1Done = true;
        if (subscription1Done && subscription2Done) resolve();
      });

      service.getSidebarCollapsed().subscribe(value => {
        expect(value).toBe(true);
        subscription2Done = true;
        if (subscription1Done && subscription2Done) resolve();
      });
    });
  });

  it('should be a singleton service', () => {
    const service1 = TestBed.inject(AppService);
    const service2 = TestBed.inject(AppService);
    expect(service1).toBe(service2);
  });

  it('should handle rapid state changes', async () => {
    const values: boolean[] = [];
    service.getSidebarCollapsed().subscribe(value => {
      values.push(value);
    });

    for (let i = 0; i < 10; i++) {
      service.setSidebarCollapsed(i % 2 === 0);
    }

    await new Promise(resolve => setTimeout(resolve, 100));
    expect(values.length).toBeGreaterThan(0);
  });

  it('should properly emit boolean values', async () => {
    await new Promise<void>((resolve) => {
      const values: boolean[] = [];
      
      service.getSidebarCollapsed().subscribe(value => {
        values.push(value);
        
        if (values.length === 2) {
          expect(typeof values[0]).toBe('boolean');
          expect(typeof values[1]).toBe('boolean');
          resolve();
        }
      });

      service.setSidebarCollapsed(true);
    });
  });
});
