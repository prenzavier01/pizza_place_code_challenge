import { Component, DebugElement } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { expect, describe, it, beforeEach } from 'vitest';
import { NamedTemplateDirective } from './named-template.directive';

@Component({
  template: `
    <ng-template name="testTemplate">Test</ng-template>
    <ng-template name="other">Other</ng-template>
  `
})
class HostComponent {}

describe('NamedTemplateDirective', () => {
  let fixture: ComponentFixture<HostComponent>;
  let debugElements: DebugElement[];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HostComponent, NamedTemplateDirective]
    }).compileComponents();

    fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    debugElements = fixture.debugElement.queryAll(By.directive(NamedTemplateDirective));
  });

  it('should find directive instances on ng-template', () => {
    expect(debugElements.length).toBeGreaterThan(0);
  });

  it('should expose name and template properties', () => {
    const dirInstance = debugElements[0].injector.get(NamedTemplateDirective) as NamedTemplateDirective;
    expect(dirInstance.name).toBe('testTemplate');
    expect(dirInstance.template).toBeTruthy();
  });
});
