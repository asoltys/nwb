import { browser } from "$app/environment";
import { writable } from "svelte/store";

const persistSession = (key: string, defaultValue: string) => {
	const s = writable(
		browser &&
		sessionStorage.getItem(key) &&
		sessionStorage.getItem(key) !== "undefined"
			? JSON.parse(sessionStorage.getItem(key) || "")
			: defaultValue,
	);

	s.subscribe((v) => {
		browser && sessionStorage.setItem(key, JSON.stringify(v));
	});

	return s;
};

export const focus = (el: HTMLElement) =>
	browser && screen.width > 1280 && setTimeout(() => el.focus(), 1);

export const mnemonic = persistSession("mnemonic", "");
export const password = persistSession("password", "");
export const address = writable();

export const NET = "bitcoin";
export const versions = {
	bitcoin: {
		private: 0x0488ade4,
		public: 0x0488b21e,
	},
	regtest: {
		private: 0x04358394,
		public: 0x043587cf,
	},
}[NET];

export const network = {
	bitcoin: {
		bech32: "bc",
		pubKeyHash: 0x00,
		scriptHash: 0x05,
		wif: 0x80,
	},
	regtest: {
		bech32: "bcrt",
		pubKeyHash: 0x6f,
		scriptHash: 0xc4,
		wif: 0xef,
	},
}[NET];

export const api = "https://mempool.space/api";

import { SingleKey, Wallet } from "@arkade-os/sdk";

const identity = SingleKey.fromHex(
	"ce66c68f8875c0c98a502c666303dc183a21600130013c06f9d1edf60207abf2",
);

export const wallet = await Wallet.create({
	identity,
	arkServerUrl: "https://arkade.computer",
});
