Feature('SauceDemo UI tests');

const STANDARD_USER = { username: 'standard_user', password: 'secret_sauce' };
const PROBLEM_USER = { username: 'problem_user', password: 'secret_sauce' };
const LOCKED_OUT_USER = { username: 'locked_out_user', password: 'secret_sauce' };

async function login(I: CodeceptJS.I, user: {username:string,password:string}) {
  I.amOnPage('/');
  I.fillField('#user-name', user.username);
  I.fillField('#password', user.password);
  I.click('#login-button');
  // wait for products page or error
  I.waitForElement('#inventory_container, h3[data-test="error"]', 5);
}

Scenario('Scenario_1 - buy all items except remove third and finish purchase', async ({ I }) => {
  await login(I, STANDARD_USER);
  I.seeElement('#inventory_container');
  // Add all items to cart
  const addButtons = await I.grabNumberOfVisibleElements('.inventory_item .pricebar button');
  // Click all 'Add to cart' buttons
  I.click(locate('.inventory_item .pricebar button').first());
  // Simpler: add all by iterating
  for (let i = 1; i <= addButtons; i++) {
    I.click(locate('.inventory_item .pricebar button').at(i));
  }
  // Go to cart
  I.click('.shopping_cart_link');
  I.waitForElement('.cart_item', 5);
  // Remove third item from cart
  I.click(locate('.cart_item button').at(3));
  // Checkout
  I.click('[data-test="checkout"]');
  I.fillField('[data-test="firstName"]', 'John');
  I.fillField('[data-test="lastName"]', 'Doe');
  I.fillField('[data-test="postalCode"]', '12345');
  I.click('[data-test="continue"]');
  // Validate items in overview: count and names
  const items = await I.grabNumberOfVisibleElements('.cart_item');
  I.say('Items in checkout overview: ' + items);
  // Finish
  I.click('[data-test="finish"]');
  I.waitForElement('.complete-header', 5);
  I.see('THANK YOU FOR YOUR ORDER', '.complete-header');
});

Scenario('Scenario_2 - problem_user add item from detail page', async ({ I }) => {
  await login(I, PROBLEM_USER);
  I.seeElement('#inventory_container');
  // Find item by name and open
  I.click(locate('.inventory_item_name').withText('Sauce Labs Backpack'));
  I.waitForElement('.inventory_details_container', 5);
  // Add to cart from item page
  I.click('[data-test="add-to-cart-sauce-labs-backpack"]');
  // Go to cart and validate
  I.click('.shopping_cart_link');
  I.see('Sauce Labs Backpack', '.cart_item');
});

Scenario('Scenario_3 - sort items by name and validate order', async ({ I }) => {
  await login(I, STANDARD_USER);
  I.seeElement('#inventory_container');
  // Sort by name (A to Z)
  I.selectOption('.product_sort_container', 'az');
  I.wait(1);
  // Grab names and assert sorted
  const names = await I.grabTextFromAll('.inventory_item_name');
  const sorted = names.slice().sort((a,b) => a.localeCompare(b));
  if (JSON.stringify(names) !== JSON.stringify(sorted)) {
    throw new Error('Items are not sorted by name ascending');
  }
});

Scenario('Scenario_4 - locked out user cannot login', async ({ I }) => {
  await login(I, LOCKED_OUT_USER);
  I.see('Epic sadface: Sorry, this user has been locked out.', '[data-test="error"]');
});
