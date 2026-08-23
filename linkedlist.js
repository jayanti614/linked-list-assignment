class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

class LinkedList {
    constructor() {
        this.head = null;
    }

    // Add node at the beginning
    addFirst(value) {
        let newNode = new Node(value);

        newNode.next = this.head;
        this.head = newNode;
    }

    // Add node at the end
    addLast(value) {
        let newNode = new Node(value);

        // If list is empty
        if (this.head === null) {
            this.head = newNode;
            return;
        }

        let current = this.head;

        while (current.next !== null) {
            current = current.next;
        }

        current.next = newNode;
    }

    // Delete node from the beginning
    deleteFirst() {
        if (this.head === null) {
            return;
        }

        this.head = this.head.next;
    }

    // Delete node from the end
    deleteLast() {
        if (this.head === null) {
            return;
        }

        // Only one node
        if (this.head.next === null) {
            this.head = null;
            return;
        }

        let current = this.head;

        while (current.next.next !== null) {
            current = current.next;
        }

        current.next = null;
    }

    // Print the linked list
    print() {
        let current = this.head;
        let result = "";

        while (current !== null) {
            result += current.value + " → ";
            current = current.next;
        }

        result += "null";
        console.log(result);
    }

    // Bonus: Find a value
    find(value) {
        let current = this.head;

        while (current !== null) {
            if (current.value === value) {
                return true;
            }

            current = current.next;
        }

        return false;
    }

    // Bonus: Delete first node containing value
    delete(value) {
        if (this.head === null) {
            return;
        }

        // If value is in the first node
        if (this.head.value === value) {
            this.head = this.head.next;
            return;
        }

        let current = this.head;

        while (current.next !== null) {
            if (current.next.value === value) {
                current.next = current.next.next;
                return;
            }

            current = current.next;
        }
    }
}


// ==================== TESTING ====================

const list = new LinkedList();

// Empty list
console.log("Empty list:");
list.print();

// Add multiple nodes
console.log("\nAdding 10, 20, 30:");
list.addLast(10);
list.addLast(20);
list.addLast(30);
list.print();

// Add at beginning
console.log("\nAfter addFirst(5):");
list.addFirst(5);
list.print();

// Delete from beginning
console.log("\nAfter deleteFirst():");
list.deleteFirst();
list.print();

// Delete from end
console.log("\nAfter deleteLast():");
list.deleteLast();
list.print();

// Test one node
console.log("\nOne node list:");
const oneNode = new LinkedList();
oneNode.addLast(100);
oneNode.print();

oneNode.deleteFirst();
oneNode.print();

// Test find
console.log("\nFind test:");
console.log(list.find(20));   // true
console.log(list.find(100));  // false

// Test delete(value)
console.log("\nAfter delete(20):");
list.delete(20);
list.print();