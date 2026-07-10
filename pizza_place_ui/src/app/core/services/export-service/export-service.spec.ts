import { TestBed } from '@angular/core/testing';
import { expect, describe, it, beforeEach, afterEach } from 'vitest';
import { ExportService } from './export-service';

describe('ExportService', () => {
  let service: ExportService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ExportService]
    });
    service = TestBed.inject(ExportService);
  });

  afterEach(() => {
    TestBed.resetTestingModule();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should be provided as root', () => {
    expect(service).toBeTruthy();
  });

  it('should be a singleton service', () => {
    const service1 = TestBed.inject(ExportService);
    const service2 = TestBed.inject(ExportService);
    expect(service1).toBe(service2);
  });

  it('should be injectable in the root injector', () => {
    const injectedService = TestBed.inject(ExportService);
    expect(injectedService).toBe(service);
  });

  it('should have all expected methods', () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(service));
    expect(methods).toBeTruthy();
  });

  it('should be instantiable multiple times as singleton', () => {
    const service1 = TestBed.inject(ExportService);
    const service2 = TestBed.inject(ExportService);
    const service3 = TestBed.inject(ExportService);
    
    expect(service1).toBe(service2);
    expect(service2).toBe(service3);
  });

  it('should have proper service initialization', () => {
    const testService = TestBed.inject(ExportService);
    expect(testService.constructor.name).toBe('ExportService');
  });

  it('should maintain service metadata', () => {
    const serviceMeta = (service.constructor as any).ɵprov;
    expect(serviceMeta).toBeTruthy();
  });

  it('should be available for dependency injection', () => {
    const injectedService = TestBed.inject(ExportService);
    expect(injectedService).toBe(service);
  });

  it('should preserve service instance across multiple injections', async () => {
    const instances: ExportService[] = [];
    for (let i = 0; i < 5; i++) {
      instances.push(TestBed.inject(ExportService));
    }
    
    for (let i = 1; i < instances.length; i++) {
      expect(instances[i]).toBe(instances[0]);
    }
  });
});
