import { TestBed } from '@angular/core/testing';

import { expect } from 'vitest';
import { LoaderService } from './loader-service';

describe('Loader', () => {
  let service: LoaderService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LoaderService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
