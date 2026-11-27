// Queue Simulator using Circular Queue

const capacity = 5;

let queue = new Array(capacity);
let front = -1;
let rear = -1;
let size = 0;

let currentMode = "ticket";

// Check whether queue is empty
function isEmpty() {
    return size === 0;
}

// Check whether queue is full
function isFull() {
    return size === capacity;
}

// Change mode
function setMode(mode) {

    currentMode = mode;

    if (mode === "ticket") {
        document.getElementById("itemName").placeholder =
            "Enter customer name";

        showMessage("Ticket Counter Mode Selected");
    } else {
        document.getElementById("itemName").placeholder =
            "Enter print job name";

        showMessage("Printer Queue Mode Selected");
    }
}

// Add item to queue (Enqueue)
function addItem() {

    let name = document.getElementById("itemName").value.trim();

    if (name === "") {
        showMessage("Please enter a name!");
        return;
    }

    if (isFull()) {
        showMessage("Queue Overflow! Queue is full.");
        return;
    }

    if (isEmpty()) {
        front = 0;
    }

    rear = (rear + 1) % capacity;

    queue[rear] = name;

    size++;

    document.getElementById("itemName").value = "";

    showMessage(
        currentMode === "ticket"
            ? name + " added to ticket queue!"
            : name + " added to printer queue!"
    );

    displayQueue();
}

// Remove item from queue (Dequeue)
function removeItem() {

    if (isEmpty()) {
        showMessage("Queue Underflow! Queue is empty.");
        return;
    }

    let removed = queue[front];

    queue[front] = undefined;

    front = (front + 1) % capacity;

    size--;

    if (isEmpty()) {
        front = -1;
        rear = -1;
    }

    showMessage(removed + " has been served!");

    displayQueue();
}

// View front element (Peek)
function peekItem() {

    if (isEmpty()) {
        showMessage("Queue is empty!");
        return;
    }

    showMessage("Front Element: " + queue[front]);
}

// Clear queue
function clearQueue() {

    queue = new Array(capacity);

    front = -1;
    rear = -1;
    size = 0;

    showMessage("Queue cleared successfully!");

    displayQueue();
}

// Display queue
function displayQueue() {

    const display = document.getElementById("queueDisplay");

    display.innerHTML = "";

    if (isEmpty()) {
        display.innerHTML = "Queue is empty";
    } else {

        for (let i = 0; i < size; i++) {

            let index = (front + i) % capacity;

            let item = document.createElement("div");

            item.className = "queue-item";

            item.textContent = queue[index];

            display.appendChild(item);
        }
    }

    document.getElementById("front").textContent =
        front === -1 ? "-" : queue[front];

    document.getElementById("rear").textContent =
        rear === -1 ? "-" : queue[rear];

    document.getElementById("size").textContent = size;
}

// Display messages
function showMessage(message) {

    document.getElementById("message").textContent = message;
}

// Initial display
displayQueue();
