class DynamicArray {
    arr: number[]
    size = 0
    /**
     * @constructor
     * @param {number} capacity
     */
    constructor(capacity: number) {
        this.arr = new Array(capacity);
    }

    /**
     * @param {number} i
     * @returns {number}
     */
    get(i: number): number {
        return this.arr[i]
    }

    /**
     * @param {number} i
     * @param {number} n
     * @returns {void}
     */
    set(i: number, n: number): void {
        this.arr[i] = n;
    }

    /**
     * @param {number} n
     * @returns {void}
     */
    pushback(n: number): void {
        const isFull = this.getSize() === this.getCapacity();
        if(isFull) this.resize()

        this.arr[this.size] = n
        this.size++
    }

    /**
     * @returns {number}
     */
    popback(): number {
        this.size--
        const value = this.arr[this.size]

        return value
    }

    /**
     * @returns {void}
     */
    resize(): void {
        this.arr = [...this.arr, ...new Array(this.getCapacity())]
    }

    /**
     * @returns {number}
     */
    getSize(): number {
        return this.size
    }

    /**
     * @returns {number}
     */
    getCapacity(): number {
        return this.arr.length
    }
}
