# Product Order List – Angular Assignment

This project is an Angular-based implementation of a simple product ordering interface.  
The application allows users to select products with quantities, review their order, and listen to the order using text-to-speech.

---

## Tech Stack

- Angular 17 (Standalone Components)
- TypeScript
- Tailwind CSS
- Karma & Jasmine (Unit Testing)
- VoiceRSS Text-to-Speech API

---

## Features

- Dynamic product selection grid
- Quantity selection from 0 to 5
- Automatic row creation when a valid product and quantity are selected
- Maximum limit of 8 products
- Validation for incomplete selections (product without quantity or vice versa)
- Removal of incomplete rows on submission
- Final order displayed in a second grid
- Text-to-speech functionality to read the order aloud
- Unit tests covering core business logic

---

## Application Flow

1. Initially, one empty row is displayed with:
   - “Choose Product”
   - “Choose Quantity”

2. When both product and quantity are selected:
   - The row is considered valid
   - A new row appears automatically (up to 8 rows)

3. The **ADD** button confirms the current row and enables the next entry.

4. If the user reaches the maximum of 8 products:
   - No new rows are added
   - A message is displayed indicating the limit

5. Clicking **Show Order**:
   - Removes all incomplete rows
   - Displays the final order in a second grid
   - Prevents submission if no valid items exist

6. Clicking **What is my Order?**:
   - Reads the order aloud using text-to-speech

---

## Validations Implemented

- Product and quantity must be selected together
- Incomplete rows are flagged visually
- Submission is blocked if no valid items are added
- Maximum of 8 products enforced
- User feedback provided without alerts or popups

---

## Project Structure

```

src/
├── app/
│   ├── app.component.ts
│   ├── app.component.html
│   ├── app.component.spec.ts
│   └── speech.service.ts
├── environments/
│   └── environment.ts
├── main.ts
└── styles.css

````

---

## Environment Configuration

The VoiceRSS API key is stored using Angular environment configuration.

### `src/environments/environment.ts`

```ts
export const environment = {
  production: false,
  VOICE_RSS_API_KEY: 'YOUR_API_KEY_HERE'
};
````

> Note: The API key is not committed to public repositories.

---

## Running the Application

### Prerequisites

* Node.js (v18 or above)
* Angular CLI 17+

### Steps

```bash
npm install
ng serve
```

Open in browser:

```
http://localhost:4200
```

---

## Running Unit Tests

Unit tests are written using Karma and Jasmine and focus on core business logic.

### Run tests locally:

```bash
ng test
```

> Note:
> Browser-based test runners require a local browser installation.
> Cloud environments such as GitHub Codespaces may not support browser execution.

---

## Unit Test Coverage

The tests cover:

* Component initialization
* Default state validation
* Dynamic row addition logic
* Product and quantity validation
* Maximum product limit enforcement
* Submission behavior
* Empty order prevention

---

## Test Results

<img width="1141" height="189" alt="image" src="https://github.com/user-attachments/assets/2e25f9cb-43a0-4d24-8001-c18447479892" />

<img width="1919" height="917" alt="image" src="https://github.com/user-attachments/assets/99c48a0c-b004-445b-8fa6-ab58fe16d0f2" />

## Demo Video
[Youtube](https://youtu.be/meNKlc_GAoc)

