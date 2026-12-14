
// 1. What is the Node.js Event Loop?

// The Node.js Event Loop is the core mechanism
//  that allows Node.js to perform non-blocking,
//   asynchronous operations—despite JavaScript being single-threaded—by
//    offloading heavy tasks to the system and executing their callbacks
//     once they finish.












// 2. What is Libuv and What Role Does It Play in Node.js?

// JavaScript (and the V8 engine) only understands how to execute JavaScript
//  code—it does not know how to read files from a hard drive,
//  open network sockets, or talk to the operating system.
//  Libuv bridges that gap.

//  while Libuv manages the Event Loop, background threads,
//  and operating system interactions that make Node.js fast
//  and non-blocking.







//3.  How Does Node.js Handle Asynchronous Operations Under the Hood?


//Node.js handles asynchronous operations under the hood
//  by combining the single-threaded V8 JavaScript engine with Libuv,
//  offloading slow I/O tasks to the operating system 
// or a background thread pool 
// so the main thread stays free to execute other code.








// 4. What is the Difference Between the Call Stack, Event Queue, and Event Loop in Node.js?

//Call Stack:

//A Last-In, First-Out (LIFO) 
// structure inside V8 that tracks and executes currently running synchronous
//  functions.


//Event Queue:

//A First-In, First-Out (FIFO)
//  waiting line where callbacks from finished async tasks wait their turn.



//Event Loop:

//A continuous background loop inside Libuv
//  that checks if the Call Stack is empty
//  and pushes the next callback from the Event Queue onto the Call Stack.








// 5. What is the Node.js Thread Pool and How to Set the Thread Pool Size?



//The Node.js Thread Pool is a collection of background worker threads
//  managed by Libuv (with a default size of 4 threads)
//  that executes heavy or blocking asynchronous tasks
//  so the main single-threaded JavaScript Event Loop never freezes.


//how to Set the Thread Pool Size:

//You can change the number of worker threads (up to a maximum of 1024)
// by setting the UV_THREADPOOL_SIZE environment 
// variable before any thread-pool task runs.




//cmd
//set UV_THREADPOOL_SIZE=8 && node index.js








//  6. How Does Node.js Handle Blocking and Non-Blocking Code Execution? 



// Node.js executes blocking (synchronous) code directly on its single main thread,
// pausing the Event Loop and freezing all other operations until the current task finishes.

//  Conversely, it delegates non-blocking (asynchronous) code
//  to Libuv and the operating system to run in the background,
//  allowing the main thread to immediately handle other requests
//  and execute the task's callback later via the Event Queue once it completes.