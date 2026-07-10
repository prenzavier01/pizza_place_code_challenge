import { TestBed } from '@angular/core/testing';
import { expect, describe, it, beforeEach } from 'vitest';
import { SanitizeUrlPipe } from './sanitize-url.pipe';
import { DomSanitizer } from '@angular/platform-browser';

describe('SanitizeUrlPipe', () => {
  let pipe: SanitizeUrlPipe;
  let sanitizer: DomSanitizer;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    sanitizer = TestBed.inject(DomSanitizer);
    pipe = new SanitizeUrlPipe(sanitizer);
  });

  it('should sanitize and return SafeUrl', () => {
    const url = 'https://example.com';
    const result = pipe.transform(url);
    expect(result).toBeTruthy();
  });
});