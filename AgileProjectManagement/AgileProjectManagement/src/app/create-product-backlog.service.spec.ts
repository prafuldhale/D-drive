import { TestBed } from '@angular/core/testing';

import { CreateProductBacklogService } from './create-product-backlog.service';

describe('CreateProductBacklogService', () => {
  let service: CreateProductBacklogService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CreateProductBacklogService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
