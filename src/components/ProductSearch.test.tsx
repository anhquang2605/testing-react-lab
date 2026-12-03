import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent, { UserEvent } from '@testing-library/user-event';
import ProductSearch from './ProductSearch';
import { server } from '../test/server';
import {delay, http, HttpResponse} from 'msw';
import { mockProducts2 } from '../test/handlers';

describe('ProductSearch', () => {
    describe('testing the product search category', () => {
        it('should fetch products based on selected category', async () => {
            const captured = await performSearchSetup();
            const user = userEvent.setup();
            render(<ProductSearch />);


            const categorySelect = screen.getByLabelText('Category');
            const searchButton = screen.getByRole('button', { name: /search/i });
            await user.selectOptions(categorySelect, 'all');
            await user.click(searchButton);
          
            expect(captured.category).toBe('all');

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