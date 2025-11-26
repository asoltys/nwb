import { describe, test, expect, vi } from 'vitest';
import { render } from '@testing-library/svelte';
import SendPage from './+page.svelte';

// Mock the wallet module
vi.mock('$lib', () => ({
	wallet: {
		sendBitcoin: vi.fn(async ({ address, amount }) => {
			return 'mock-txid-123';
		})
	}
}));

describe('Send Page', () => {
	test('renders send form with inputs and button', () => {
		const { container } = render(SendPage);

		const addressInput = container.querySelector('input[placeholder="Address"]');
		const amountInput = container.querySelector('input[placeholder="Amount"]');
		const submitButton = container.querySelector('button[type="submit"]');

		expect(addressInput).toBeTruthy();
		expect(amountInput).toBeTruthy();
		expect(submitButton).toBeTruthy();
	});

	test('has default values for amount and address', () => {
		const { container } = render(SendPage);

		const addressInput = container.querySelector('input[placeholder="Address"]') as HTMLInputElement;
		const amountInput = container.querySelector('input[placeholder="Amount"]') as HTMLInputElement;

		expect(amountInput.value).toBe('21');
		expect(addressInput.value).toContain('ark1qq');
	});
});
