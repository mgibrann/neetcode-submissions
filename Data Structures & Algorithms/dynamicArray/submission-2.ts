class DynamicArray {
    private arr: number[];
    private size = 0;

    constructor(capacity: number) {
        this.arr = new Array(capacity);
    }

    get(i: number): number {
        return this.arr[i];
    }

    set(i: number, n: number): void {
        this.arr[i] = n;
    }

    pushback(n: number): void {
        if (this.size === this.arr.length) this.resize();

        this.arr[this.size] = n;
        this.size++;
    }

    popback(): number {
        this.size--;
        return this.arr[this.size];
    }

    resize(): void {
        const newArr: number[] = new Array(this.arr.length * 2);

        for (let i = 0; i < this.size; i++) {
            newArr[i] = this.arr[i];
        }

        this.arr = newArr;
    }

    getSize(): number {
        return this.size;
    }

    getCapacity(): number {
        return this.arr.length;
    }
}