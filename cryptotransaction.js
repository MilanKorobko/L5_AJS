import { Transaction } from "./transaction.js";

export class CryptoTransaction extends Transaction {
    #walletAddress;

    constructor(Sender, Amount, IsCompleted, WalletAddress) {
        super(Sender, Amount, IsCompleted);
        this.#walletAddress = WalletAddress;
    }

    get WalletAddress() {
        return this.#walletAddress;
    }
    set WalletAddress(value) {
        this.#walletAddress = value;
    }

    Show() {
        super.Show();
        console.log(this.#walletAddress);
    }

    delete() {
        super.delete();
        clearInterval(this.#walletAddress);
        this.#walletAddress = null;
    }

    copy() {
        return this;
    }

    clone() {
        return new CryptoTransaction(this.Sender, this.Amount, this.IsCompleted, this.#walletAddress);
    }
}
