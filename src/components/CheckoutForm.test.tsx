import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent, { UserEvent } from '@testing-library/user-event';
import CheckoutForm from './CheckoutForm';
import { server } from '../test/server';
import {delay, http, HttpResponse} from 'msw';

const PRICE = 129.99;
describe('CheckoutForm', () => {
  // Write your tests here
  describe('CheckoutForm Initial Render', () => {
    it('should render the form with all input fields and submit button', () => {
        render(<CheckoutForm total={PRICE} />);
        const emailInput = screen.getByLabelText('Email');
        const nameInput = screen.getByLabelText('Customer name');
        const addressInput = screen.getByLabelText('Shipping address');
        const submitButton = screen.getByRole('button', { name: /place order/i });
        expect(emailInput).toBeInTheDocument();
        expect(nameInput).toBeInTheDocument();
        expect(addressInput).toBeInTheDocument();
        expect(submitButton).toBeInTheDocument();
        expect(
            screen.getByText(`Total: $${PRICE.toFixed(2)}`)
        ).toBeInTheDocument();
    })
  })
  describe('CheckoutForm Empty form validation', () => {
    it('should display validation messages when submitting empty form', async () => {
        render(<CheckoutForm total={PRICE} />);
        const submitButton = screen.getByRole('button', { name: /place order/i });
        const user = userEvent.setup();
        await user.click(submitButton);
        expect(screen.getByText('All fields are required.')).toBeInTheDocument();
    })
  })
  describe('CheckoutForm Invalid email validation', () => {
    it('should display validation message when submitting form with invalid email', async () => {
        render(<CheckoutForm total={PRICE} />);
        const user = userEvent.setup();
        const emailInput = screen.getByLabelText('Email');
        const nameInput = screen.getByLabelText('Customer name');
        const addressInput = screen.getByLabelText('Shipping address');
        const submitButton = screen.getByRole('button', { name: /place order/i });
        await user.type(emailInput, 'invalid-email');
        await user.type(nameInput, 'John Doe');
        await user.type(addressInput, '123 Main St');
        await user.click(submitButton);
        expect(screen.getByText('Please enter a valid email.')).toBeInTheDocument();
    })
  })
  describe('Submission is not possible when the form is invalid', () => {
    it('should not call fetch when submitting invalid form', async () => {
      const mocking = vi.fn();
      //simulate a mock fetch function which is a global function
      vi.stubGlobal('fetch', mocking);
      const user = userEvent.setup();
      render(<CheckoutForm total={PRICE} />);
      const submitButton = screen.getByRole(
        'button',
        {
          name: /place order/i
        }
      )
      await user.click(submitButton);
      expect(mocking).not.toHaveBeenCalled();
    })

  })
  describe('Successful form submission', () => {  
    it('should call fetch with correct data when submitting valid form', async () => {
      const user = userEvent.setup();
      render(<CheckoutForm total={PRICE} />);
      const emailInput = screen.getByLabelText('Email');
      const nameInput = screen.getByLabelText('Customer name');
      const addressInput = screen.getByLabelText('Shipping address');
      const submitButton = screen.getByRole('button', { name: /place order/i });
      await user.type(emailInput, 'john.doe@example.com');
      await user.type(nameInput, 'John Doe');
      await user.type(addressInput, '123 Main St');
      await user.click(submitButton);
      expect(await screen.findByText('Order placed successfully!')).toBeInTheDocument();
    })
  
    describe('Failed API call', () => {
      it('should display error message when API call fails', async () => {
        server.use(
          http.post('*/api/checkout', (req) => {
            return HttpResponse.json({
              success: false,
              message: 'Checkout failed',
            }, { status: 500 });
          })
        );
        const user = userEvent.setup();
        render(<CheckoutForm total={PRICE} />);
        await userEnterFormRight(user);
        expect(await screen.findByText('Unable to place your order. Please try again.')).toBeInTheDocument();
      })
    })
    describe('Loading state', () => {
      it('should display loading state briefly', async () => {
        server.use(
          http.post(
            '*/api/checkout',
            async (req) => {
              await delay(500);
              return HttpResponse.json(
                {
                  success: true,
                  message: "Order placed successfully!"
                }
              )
            }        
          )
        )
        const user = userEvent.setup();
        render(
          <CheckoutForm total={PRICE} />
        )
        await userEnterFormRight(user);
        const submitButton = screen.getByRole('button', { name: 'Placing Order...' });
        expect(
          submitButton
        ).toBeDisabled();
        expect(
          await screen.findByText('Order placed successfully!')
        ).toBeInTheDocument();
      })
    })
    describe('CheckoutForm Payload Verification', () => {
      it('should send the correct JSON payload when submitting the form', async () => {
        let capturedBody: unknown;

        // Override the handler for this test only to capture request.json()
        server.use(
          http.post('*/api/checkout', async ({ request }) => {
            capturedBody = await request.json();

            return HttpResponse.json({
              success: true,
              message: 'Order placed successfully!',
              order: capturedBody,
            });
          })
        );

        const user = userEvent.setup();
        render(<CheckoutForm total={PRICE} />);
        await userEnterFormRight(user);

        // Wait for the UI to finish submitting before asserting on the captured request
        expect(await screen.findByText('Order placed successfully!')).toBeInTheDocument();

        // Verify the exact JSON object sent to the endpoint
        expect(capturedBody).toEqual({
          email: 'john.doe@example.com',
          name: 'John Doe',
          address: '123 Main St',
          total: PRICE
        });
      });
    });
    describe('CheckoutForm display error message when no API call can be made', () => {
      it('should display error message when API call fails', async () => {
        server.use(
        http.post('/api/checkout', () => {
          return HttpResponse.error();
        })
        )
        const user = userEvent.setup();
        render(<CheckoutForm total={PRICE} />);
        await userEnterFormRight(user);
        expect(await screen.findByText('Unable to place your order. Please try again.')).toBeInTheDocument();
        })
      
    })
    describe('check content header', () => {
      it('should have content-type header set to application/json', async () => {
        let capturedHeaders: string | null = null;

        server.use(
          http.post('*/api/checkout', async ({ request }) => {
            capturedHeaders = await request.headers.get('Content-Type');
            return HttpResponse.json({
              success: true,
              message: 'Order placed successfully!',
            });
          })
        )
        let user = userEvent.setup();
        render(<CheckoutForm total={PRICE} />);
        await userEnterFormRight(user);
        expect(capturedHeaders).toBe('application/json');
      })
    })
  })
});

const userEnterFormRight = async (user: UserEvent, ) => {
  const emailInput = screen.getByLabelText('Email');
  const nameInput = screen.getByLabelText('Customer name');
  const addressInput = screen.getByLabelText('Shipping address');
  const submitButton = screen.getByRole('button', { name: /place order/i });
  await user.type(emailInput, 'john.doe@example.com');
  await user.type(nameInput, 'John Doe');
  await user.type(addressInput, '123 Main St');
  await user.click(submitButton);
}