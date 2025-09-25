import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListofpostComponent } from './listofpost.component';

describe('ListofpostComponent', () => {
  let component: ListofpostComponent;
  let fixture: ComponentFixture<ListofpostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListofpostComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListofpostComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
