<script>
	let getHex = async (txid) => {
		if (txid instanceof Uint8Array) txid = hex.encode(txid);
		return hex.decode(await fetch(`${api}/tx/${txid}/hex`).then((r) => r.text()));
	};

	let send = async () => {
		let sats = 100000000;
		let b = (n) => (Number(n) / sats).toFixed(8);
		let inputs = [];
		let outputs = [];
		let fee, tx;

		let i = 0;
		let total = 0n;
		let amount = BigInt(amt);

		while (total < amount) {
			total += BigInt(utxos[i].value);
			i++;
			if (i > utxos.length) throw new Error('insufficient funds');
		}

		let change = total - amount;

		tx = new btc.Transaction();

		for await (let { input, vout, txid } of utxos.slice(0, i)) {
			tx.addInput({
				txid,
				index: vout,
				nonWitnessUtxo: await getHex(txid),
				sequence: 0xfffffffd
			});
		}

		tx.addOutputAddress(destination, amount, network);
		tx.addOutputAddress(address, change, network);

		while (i <= utxos.length) {
			fee = BigInt(rate) * BigInt(tx.unsignedTx.length * 2);

			if (fee <= change) {
				let q = new btc.Transaction();
				for (let i = 0; i < tx.inputsLength; i++) {
					let input = tx.getInput(i);

					let nonWitnessUtxo = await getHex(input.txid);
					q.addInput({ ...input, nonWitnessUtxo });
				}
				q.addOutput(tx.getOutput(0));
				q.addOutputAddress(address, change - fee, network);
				tx = q;

				break;
			} else {
				if (i === utxos.length) {
					if (fee > amount) throw new Error('insufficient funds');
					else {
						let q = new btc.Transaction();
						for (let i = 0; i < tx.inputsLength; i++) {
							let input = tx.getInput(i);

							let nonWitnessUtxo = await getHex(input.txid);
							q.addInput({ ...input, nonWitnessUtxo });
						}

						q.addOutputAddress(destination, total - fee, network);

						tx = q;
						break;
					}
				}

				let { txid, vout } = utxos[++i];
				tx.addInput({
					hash: txid,
					index: vout,
					nonWitnessUtxo: await getHex(txid)
				});
			}
		}

		let privkey = node.privateKey;
		for (let i = 0; i < tx.inputsLength; i++) {
			tx.signIdx(privkey, 0);
			let input = tx.getInput(i);
			let utxo = input.nonWitnessUtxo.outputs[input.index];

			inputs = [
				...inputs,
				{
					address: btc.Address(network).encode(btc.OutScript.decode(utxo.script)),
					amount: b(utxo.amount)
				}
			];
		}

		outputs = tx.outputs.map((o) => ({
			address: btc.Address(network).encode(btc.OutScript.decode(o.script)),
			amount: b(o.amount)
		}));

		tx.finalize();

		txid = await fetch(`${api}/tx`, {
			method: 'POST',
			body: tx.hex
		}).then((r) => r.text());
	};
</script>
