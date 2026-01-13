import { AppComponent } from './app.component';

describe('Product Order List – Unit Tests', () => {
  let component: AppComponent;

  beforeEach(() => {
    component = new AppComponent(null as any);
  });

  // 1. Component creation
  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  // 2. Initial state validation
  it('should start with one empty row', () => {
    expect(component.rows.length).toBe(1);
    expect(component.rows[0].product).toBeNull();
    expect(component.rows[0].quantity).toBeNull();
  });

  // 3. Add row when both product and quantity are selected
  it('should add a new row when product and quantity are selected', () => {
    component.rows[0].product = 'Pencil';
    component.rows[0].quantity = 2;

    component.onChange(0);

    expect(component.rows.length).toBe(2);
  });

  // 4. Do not add row if only product is selected
  it('should not add a new row if only product is selected', () => {
    component.rows[0].product = 'Pencil';

    component.onChange(0);

    expect(component.rows.length).toBe(1);
  });

  // 5. Do not add row if only quantity is selected
  it('should not add a new row if only quantity is selected', () => {
    component.rows[0].quantity = 3;

    component.onChange(0);

    expect(component.rows.length).toBe(1);
  });

  // 6. Validation error when product and quantity mismatch
  it('should mark row as invalid if product and quantity are mismatched', () => {
    component.rows[0].product = 'Pens';

    component.onChange(0);

    expect(component.rowErrors[0]).toBeTrue();
  });

  // 7. Enforce maximum of 8 products
  it('should not allow more than 8 product rows', () => {
    for (let i = 0; i < 8; i++) {
      component.rows[i].product = 'Pencil';
      component.rows[i].quantity = 1;
      component.onChange(i);
    }

    expect(component.rows.length).toBe(8);
    expect(component.maxLimitReached).toBeTrue();
  });

  // 8. Show order should remove incomplete rows
  it('should remove incomplete rows when Show Order is clicked', () => {
    component.rows = [
      { product: 'Pencil', quantity: 2 },
      { product: null, quantity: null },
    ];

    component.showOrder();

    expect(component.rows.length).toBe(1);
    expect(component.rows[0].product).toBe('Pencil');
  });

  // 9. Show order should fail if no valid products exist
  it('should show validation error if Show Order is clicked with no valid items', () => {
    component.rows = [{ product: null, quantity: null }];

    component.showOrder();

    expect(component.showValidationError).toBeTrue();
  });

  // 10. Show order should succeed with valid items
  it('should populate finalOrder when valid products exist', () => {
    component.rows = [
      { product: 'Eraser', quantity: 1 },
      { product: null, quantity: null },
    ];

    component.showOrder();

    expect(component.finalOrder.length).toBe(1);
    expect(component.finalOrder[0].product).toBe('Eraser');
  });
});
