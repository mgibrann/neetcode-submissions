class ListNode:
    def __init__(self, val: int):
        self.val = val
        self.next = None


class LinkedList:
    def __init__(self):
        # list is empty at the start
        self.head = None
        self.tail = None

    def get(self, index: int) -> int:
        # start from head, count position with i
        current = self.head
        i = 0

        while current is not None:
            # reached the index, return its value
            if i == index:
                return current.val

            # move to the next node
            current = current.next
            i += 1

        # list ended before reaching the index
        return -1

    def insertHead(self, val: int) -> None:
        new_node = ListNode(val)

        # point new node to the old head (None if list is empty)
        new_node.next = self.head

        # if list is empty, new node is also the tail
        if self.head is None:
            self.tail = new_node

        # new node becomes the head
        self.head = new_node

    def insertTail(self, val: int) -> None:
        new_node = ListNode(val)

        # if list is empty, new node is both head and tail
        if self.tail is None:
            self.head = new_node
            self.tail = new_node
            return

        # link the old tail to new node, then update tail
        self.tail.next = new_node
        self.tail = new_node

    def remove(self, index: int) -> bool:
        # list is empty, nothing to remove
        if self.head is None:
            return False

        # remove the first node by moving head forward
        if index == 0:
            self.head = self.head.next
            # if list becomes empty, clear tail too
            if self.head is None:
                self.tail = None
            return True

        # stop at the node before the target (index - 1)
        prev = self.head
        i = 0
        while i < index - 1 and prev.next is not None:
            prev = prev.next
            i += 1

        # index is out of bounds
        target = prev.next
        if target is None:
            return False

        # skip the target
        prev.next = target.next

        # if target was the last node, move tail back
        if target is self.tail:
            self.tail = prev
        return True

    def getValues(self) -> list[int]:
        values = []
        current = self.head

        # visit every node and collect its value
        while current is not None:
            values.append(current.val)
            current = current.next

        return values