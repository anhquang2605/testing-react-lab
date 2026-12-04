import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor, waitForElementToBeRemoved } from '@testing-library/react';
import userEvent, { UserEvent } from '@testing-library/user-event';
import ProductSearch from './ProductSearch';
import { server } from '../test/server';
import {delay, http, HttpResponse} from 'msw';
import { mockProducts2 } from '../test/handlers';

describe('ProductSearch', () => {
    describe('testing the product search category', () => {
        it('should fetch products based on selected category', async () => {
            const captured = performSearchSetup();
            const user = userEvent.setup();
            render(<ProductSearch />);


            const categorySelect = screen.getByLabelText('Category');
            const searchButton = screen.getByRole('button', { name: /search/i });
            await user.selectOptions(categorySelect, 'all');
            await user.click(searchButton);
          
            expect(captured.category).toBe('all');
            expect(captured.sort).toBe('price');

        })
    })
    describe('testing the product search category', () => {
        it('should only fetch products in the selected category', async () => {
            const captured = performSearchSetup();
            const user = userEvent.setup();
            render(<ProductSearch />);
            await user.selectOptions(screen.getByLabelText('Category'), 'electronics');
            await user.click(screen.getByRole('button', { name: /search/i }));
            expect(captured.category).toBe('electronics');
            expect(captured.sort).toBe('price');
        })
    })
    describe('Testing if products are displayed after search', () => {
        it('should display products after search', async () => {
            const user = userEvent.setup();
            render(<ProductSearch />);
            await user.selectOptions(screen.getByLabelText('Category'), 'all');
            await user.click(screen.getByRole('button', { name: /search/i }));
            for (const product of mockProducts2) {
                expect(await screen.findByText(product.name)).toBeInTheDocument();
            }
        })
    })
    describe('Testing for the loading state', () => {
        it('should display loading state while fetching products', async () => {
            server.use(
                http.get('*/api/products2', async ({ request }) => {
                    await delay(500);
                    return HttpResponse.json({
                        products: mockProducts2,
                    });
                })
            )
            const user = userEvent.setup();
            render(<ProductSearch />);
            await user.selectOptions(screen.getByLabelText('Category'), 'all');
            await user.click(screen.getByRole('button', { name: /search/i }));
            expect(screen.getByText("Loading products...")).toBeInTheDocument();
            await waitForElementToBeRemoved(() =>
                  screen.queryByText('Loading products...')
            );
        })              
    })
    describe('Testing for the error state', () => {
        it('should display error state if fetch fails', async () => {
            server.use(
                http.get('*/api/products2', () => {
                return HttpResponse.json(
                { message: 'Server error' },
                { status: 500 }
                );
            }));
            const user = userEvent.setup();
            render(<ProductSearch />);
            const categorySelect = screen.getByLabelText('Category');
            const searchButton = screen.getByRole('button', { name: /search/i });
            await user.selectOptions(categorySelect, 'all');
            await user.click(searchButton);
            expect(await screen.findByRole('alert')).toHaveTextContent('Something went wrong. Please try again.');
        })
    })
    describe('Testing for network error', () => {
        it('should display error state if network error occurs', async () => {
            server.use(
                http.get('*/api/products2', () => {
                return HttpResponse.error();
            }));
            const user = userEvent.setup();
            render(<ProductSearch />);
            const categorySelect = screen.getByLabelText('Category');
            const searchButton = screen.getByRole('button', { name: /search/i });
            await user.selectOptions(categorySelect, 'all');
            await user.click(searchButton);
            expect(await screen.findByRole('alert')).toHaveTextContent('Something went wrong. Please try again.');
        })
    })
})

const performSearchSetup = () => {
    const captured = {
        category: null as string | null,
        sort: null as string | null,
    };

    server.use(
        http.get('*/api/products2', ({ request }) => {
            const url = new URL(request.url);

            captured.category = url.searchParams.get('category');
            captured.sort = url.searchParams.get('sort');

            return HttpResponse.json({
                products: mockProducts2,
            });
        })
    );

    return captured;
};