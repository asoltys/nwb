import { describe, test, expect, vi } from 'vitest';
import { render } from '@testing-library/svelte';
import BalancePage from './+page.svelte';

// Mock all the dependencies
vi.mock('$lib', () => ({
	mnemonic: { subscribe: (fn: any) => fn('test mnemonic words here') },
	password: { subscribe: (fn: any) => fn('testpassword') },
	versions: {
		private: 0x0488ade4,
		public: 0x0488b21e
	}
}));

vi.mock('@arkade-os/sdk', () => ({
	SingleKey: {
		fromHex: vi.fn(() => ({}))
	},
	Wallet: {
		create: vi.fn(async () => ({
			getBalance: vi.fn(async () => ({
				available: 100000,
				pending: 0
			}))
		}))
	}
}));

describe('Balance Page', () => {
	test('renders receive and send buttons', () => {
		const { container } = render(BalancePage);

		const receiveLink = container.querySelector('a[href="/receive"]');
		const sendLink = container.querySelector('a[href="/send"]');

		expect(receiveLink).toBeTruthy();
		expect(sendLink).toBeTruthy();
	});
});
