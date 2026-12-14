export class Transaction {
    #sender;
    #amount;
    #isCompleted;

    constructor(Sender, Amount, IsCompleted) {
        this.#sender = Sender;
        this.#amount = Amount;
        this.#isCompleted = IsCompleted;
    }

    get Sender() {
        return this.#sender;
    }
    set Sender(value) {
        this.#sender = value;
    }

    get Amount() {
        return this.#amount;
    }
    set Amount(value) {
        this.#amount = value;
    }

    get IsCompleted() {
        return this.#isCompleted;
    }
    set IsCompleted(value) {
        this.#isCompleted = value;
    }

    // Приватный метод, аналогичный #ReadStatus() в Book
    #CompleteStatus() {
        this.#isCompleted = !this.#isCompleted;
    }

    Show() {
        console.log(this.#sender);
        console.log(this.#amount);
        if (this.#isCompleted) {
            console.log("Транзакция выполнена");
        } else {
            console.log("Транзакция не выполнена");
        }
    }

    delete() {
        clearInterval(this.#sender);
        this.#sender = null;
        clearInterval(this.#amount);
        this.#amount = null;
        clearInterval(this.#isCompleted);
        this.#isCompleted = null;
    }

    copy() {
        return this;
    }

    clone() {
        return new Transaction(this.#sender, this.#amount, this.#isCompleted);
    }
}
