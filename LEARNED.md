## React Testing Library
- Render UI in a simulated browsers
- allow to interact just like user
- 3 IMPORTANT FUNCTIONS:
- Function	Purpose
render()	Renders a React component
screen	Finds elements on the rendered page
expect()	Checks whether something is correct

1. getByRole()
screen.getByRole('button', { name: 'Login' });


Finds an element based on its accessible role and name.

Examples:
screen.getByRole('button', { name: 'Login' });

screen.getByRole('heading', { name: 'Welcome' });

screen.getByRole('textbox', { name: 'Email' });

2. getByText()
screen.getByText('Welcome to our store');


Finds an element containing the specified text.

Useful for:
- Product descriptions.
- Error messages.
- Notifications.
- Informational text.

3. getByLabelText()
screen.getByLabelText('Email');


Finds a form control associated with a label.

This is particularly useful for testing forms.

4. getByTestId()
screen.getByTestId('product-price');


Finds an element using a custom data-testid attribute.

Example:
<p data-testid="product-price">$29.99</p>


Use this when an element cannot be reliably identified through its accessible role, label, or text.

Don't make data-testid your default way of finding elements.

5. Understand the difference between getBy, queryBy, and findBy
This is particularly important.
Query	Behavior	When to use
getBy	Returns element or throws immediately	Element should exist
queryBy	Returns element or null	Checking absence
findBy	Returns a Promise	Element appears asynchronously

- Can add timeout option to prolong the getters ex: findBy('', {}, {timeout: 3000})
- in form validation, despite using await on user event, the form is still synchronous so no need to use findByText, unless the poeration is Async
6. What is userEvent?
![alt text](image.png)
React Testing Library provides userEvent through a separate package.

It simulates user interactions, such as:
- Clicking buttons.
- Typing into inputs.
- Selecting options.
- Tabbing between elements.
First, import it:
import userEvent from '@testing-library/user-event';

1. mock function
Consider:
const mockAddToCart = vi.fn();


This creates a mock function.

A mock function allows us to track:
- Whether a function was called.
- How many times it was called.
- What arguments were passed to it.
- can also mock global function with vi.stubGlobal('function-name', themock)
- ex: const themock = vi.fn(); vi.stubGlobal('fetch', themock)
8. Testing forms
- getByLabelText('label name'): get the inputs associate with the labels, make sure the label and the input connected via htmlFor attribute

9. Test API call with MSW
- Why do we need these three lifecycle methods?
    **Method**	    **Purpose**
    beforeAll	Start the mock server
    afterEach	Reset handlers so tests don't affect each other
    afterAll	Shut down the mock server

    **Important**: Your existing Vitest configuration should already point to ./src/test/setup.ts. You don't need to change it if that's still the case.
10.  Override exsisting handler for paritcular testing
- server.use('handler )
- will over ride the defined handler 
- make sure to call server.resetHandlers() afterEach so that the overid edoes not affect other test

11. wait for condition or callback to be true
- waitFor()
- waitForElementToBeRemoved when waiting for an existing element to disappear.
- Sometimes you're not waiting for an element to appear. Instead, you're waiting for a condition or callback to become true.
ex: 
    import { waitFor } from '@testing-library/react';

    await waitFor(() => {
    expect(mockFunction).toHaveBeenCalled();
    });
- default timeout for these are 1000ms

12. Integeration testing
- Test to make sure that everything is working together as a whole.

13. simulate error
- network error: 
server.use(
  http.post('*/api/checkout', () => {
    return HttpResponse.error();
  })
);
- HTTP error message:
server.use(
  http.post('*/api/checkout', () => {
    return HttpResponse.error();
  })
);

14. When you destructure a property, you get its current value. You don't maintain a live connection to that property.
15. This is a useful JavaScript concept: object references and asynchronous execution. You'll encounter it frequently when testing API requests. always use object reference to return from a function especially when dealing with async function

### Playwright
![alt text](image-1.png)
16. page.locator('element name'): to find html element within the page
17. page can be obtained from the test
18. Prefer getByRole() and getByLabel() because they resemble how real users interact with your application.
19. page.route('path', handler) like server.use in MSW. will over ride all the server handlers. with the provided route into the handler, use await route.fullfil() to simulate response of an api call to that provided path
20. route.abort() to represent server fail or network error
21. Important play wright methods
2. Important Playwright methods
Method	Purpose
page.goto('/')	Navigate to a page
page.getByRole('link')	Find a link
page.getByRole('button')	Find a button
page.url()	Get the current URL
page.goBack()	Navigate backward
page.goForward()	Navigate forward
page.waitForURL()	Wait for a URL change
toHaveURL()
23. Get a certain section then find within the section
const cart = page.getByRole('region', { name: 'Shopping Cart' });
cart.getByText

24. Part 1 — Understanding dropdown testing
Playwright provides several useful methods for interacting with dropdowns.
Method	Purpose
selectOption()	Select an option from a native HTML <select>
getByLabel()	Locate a control through its label
getByRole()	Locate elements by accessible role
toHaveValue()	Verify the selected value
toHaveText()	Verify displayed text

25. working with list items
  const productList = page.locator('#product-list').getByRole('listitem');

26. Check box and radio
Important Playwright methods
Method	Purpose
check()	Select a checkbox or radio button
uncheck()	Deselect a checkbox
toBeChecked()	Verify an option is selected
not.toBeChecked()	Verify an option is not selected
isChecked()	Returns a boolean indicating selection state
click()	Simulates a normal click

27. Playwright can handle browser dialogs through the page.on('dialog') event.

There are three common dialog types:
Dialog	Purpose	Playwright action
alert	Displays a message	dialog.accept()
confirm	Asks the user to confirm	dialog.accept() or dialog.dismiss()
prompt	Requests text input	dialog.accept('Your text')


test('should display an alert', async ({ page }) => {
    await page.goto('/');

    page.on('dialog', async (dialog) => {
        expect(dialog.type()).toBe('alert');
        expect(dialog.message()).toBe('Hello!');
        await dialog.accept();
    });

    await page.getByRole('button', { name: 'Show Alert' }).click();
});
28. In regex, rememeber to escape $ with \$ so it wont signal the end in string matching pattern
29. Use toHaveValue() to verify input values instead of to have text();