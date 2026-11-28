const list = ["nemo"];

// const large = new Array(100).fill("nemo");

function findNemo(array) {
  try {
    // let t0 = performance.now();
    // console.log("Inside Find Nemo!", t0);
    for (let i = 0; i < array.length; i++) {
      if (array[i] === "nemo") {
        console.log("Found Nemo!");
      }
    }
    // let t1 = performance.now();
    // console.log(`call to find nemo took ${t1 - t0} miliseconds`);
  } catch (error) {
    console.error("error -> ", error);
  }
}

findNemo(list); //(Fair) O(n) - Linear Time -> as number of inputs increase no of operations increase

const boxes = [0, 1, 2, 3, 4, 5];

function logFirstTwoBoxes(boxes) {
  console.log(boxes[0]); // O(1)
  console.log(boxes[1]); // O(1)
}

logFirstTwoBoxes(boxes); //(Excellent) O(2) - eventually flat line irrespctve or number of inputs hence O(1) - Constant Time
