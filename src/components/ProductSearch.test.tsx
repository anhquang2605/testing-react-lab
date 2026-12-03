import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent, { UserEvent } from '@testing-library/user-event';
import ProductSearch from './ProductSearch';
import { server } from '../test/server';
import {delay, http, HttpResponse} from 'msw';

describe('ProductSearch', () => {
    describe('testing the product search category', () => {
        it('should fetch products based on selected category', async () => {
           
            const user = userEvent.setup();
            render(<ProductSearch />);
            const categorySelect = screen.getByLabelText('Category');
            const searchButton = screen.getByRole('button', { name: /search/i });
            await user.selectOptions(categorySelect, 'all');
            await user.click(searchButton);
            let {capturedCategory, capturedSort} = await performSearchSetup();
            expect(capturedCategory).toBe('all');

        })
    })
})

const performSearchSetup = async () => {
    let capturedCategory: string | null = null;
    let capturedSort: string | null = null;
    server.use(
        http.get('*/api/products2', async ({ request }) => {
            const url = new URL(request.url);
            const category = url.searchParams.get('category');
            const sort = url.searchParams.get('sort');
            capturedCategory = category;
            capturedSort = sort;
             return HttpResponse.json({
                products: [
                    {
                    id: 1,
                    name: 'Wireless Mouse',
                    category: 'electronics',
                    },
                ],
            });
        })
    )
    return { capturedCategory, capturedSort };
}