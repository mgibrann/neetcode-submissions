class ListNode {
  val: number
  next: ListNode | null

  constructor(val: number) {
    this.val = val
    this.next = null
  }
}

class LinkedList {
  head: ListNode | null
  tail: ListNode | null

  constructor() {
    // list is empty at the start
    this.head = null
    this.tail = null
  }

  /**
   * @param {number} index
   * @return {number}
   */
  get(index: number): number {
    // start from head, count position with i
    let current = this.head
    let i = 0

    while (current !== null) {
      // reached the index, return its value
      if (i === index) return current.val

      // move to the next node
      current = current.next
      i++
    }

    // list ended before reaching the index
    return -1
  }

  /**
   * @param {number} val
   * @return {void}
   */
  insertHead(val: number): void {
    const newNode = new ListNode(val)

    // point new node to the old head (null if list is empty)
    newNode.next = this.head

    // if list is empty, new node is also the tail
    if (this.head === null) {
      this.tail = newNode
    }

    // new node becomes the head
    this.head = newNode
  }

  /**
   * @param {number} val
   * @return {void}
   */
  insertTail(val: number): void {
    const newNode = new ListNode(val)

    // if list is empty, new node is both head and tail
    if (this.tail === null) {
      this.head = newNode
      this.tail = newNode
      return
    }

    // link the old tail to new node, then update tail
    this.tail.next = newNode
    this.tail = newNode
  }

  /**
   * @param {number} index
   * @return {boolean}
   */
  remove(index: number): boolean {
    // list is empty, nothing to remove
    if (this.head === null) return false

    // remove the first node by moving head forward
    if (index === 0) {
      this.head = this.head.next
      // if list becomes empty, clear tail too
      if (this.head === null) this.tail = null
      return true
    }

    // stop at the node before the target (index - 1)
    let prev = this.head
    let i = 0
    while (i < index - 1 && prev.next !== null) {
      prev = prev.next
      i++
    }

    // index is out of bounds
    const target = prev.next
    if (target === null) return false

    // skip the target
    prev.next = target.next

    // if target was the last node, move tail back
    if (target === this.tail) this.tail = prev
    return true
  }

  /**
   * @return {number[]}
   */
  getValues(): number[] {
    const values: number[] = []
    let current = this.head

    // visit every node and collect its value
    while (current !== null) {
      values.push(current.val)
      current = current.next
    }

    return values
  }
}