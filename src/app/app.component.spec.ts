import { AppComponent } from './app.component';

describe('AppComponent', () => {
  let component: AppComponent;

  beforeEach(() => {
    component = new AppComponent(null as any);
  });

  it('should create component', () => {
    expect(component).toBeTruthy();
  });

  it('should add new row when product and quantity are selected', () => {
    component.rows[0].product = 'Pencil';
    component.rows[0].quantity = 2;

    component.onChange(0);

    expect(component.rows.length).toBe(2);
  });

  it('should not add new row if only product is selected', () => {
    component.rows[0].product = 'Pencil';

    component.onChange(0);

    expect(component.rows.length).toBe(1);
  });

  it('should not add new row if only quantity is selected', () => {
    component.rows[0].quantity = 2;

    component.onChange(0);

    expect(component.rows.length).toBe(1);
  });
});
