☕ Automated Tests: Coffee Cart with Playwright + POM

This project contains a suite of automated tests for the Coffee Cart application, built using [Playwright](https://playwright.dev/) and the Page Object Model (POM) design pattern. The tests cover key functionalities such as cart operations, promotions, item updates, and behavior after page reload.


## 🚀 Technologies Used

- [Playwright](https://playwright.dev/)
- JavaScript / TypeScript
- Node.js
- Page Object Model (POM)


 📁 Project Structure

 qa_pw_coffecart_pom/
 
 ├── src/ 
 
 │ └── pages/ 
 
 │ ├── MenuPage.ts 
 
 │ └── CartPage.ts ├── tests/ 
 
 │ ├── addToCart/
 
 │ ├── removeFromCart/ 
 
 │ ├── promoTests/ 
 
 │ ├── refreshCart/ 
 
 │ └── updateCart/ 
 
 ├── playwright.config.ts 
 
 └── README.md



 ✅ Features Tested

- Add items to cart
- Remove items individually or in bulk
- Update quantity and total price
- Accept or decline promotional offers
- Display empty cart message
- Data persistence after page reload




🧪 How to Run the Tests

1. Install dependencies:

```bash
npm install

npx playwright test

npx playwright show-report

🧠 Page Object Model

All UI interactions are encapsulated in reusable classes (MenuPage, CartPage), making the test code clean, maintainable, and scalable.


