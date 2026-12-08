//your JS code here. If required.
const outputDiv = document.getElementById("output");

function delay(ms, value) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(value), ms);
  });
}

function manipulateArray() {
  return delay(3000, [1, 2, 3, 4])
    .then((arr) => {
      const evens = arr.filter((num) => num % 2 === 0);
      return delay(1000, evens);
    })
    .then((evens) => {
      if (outputDiv) {
        outputDiv.textContent = evens.join(",");
      }
      const doubled = evens.map((num) => num * 2);
      return delay(2000, doubled);
    })
    .then((doubled) => {
      if (outputDiv) {
        outputDiv.textContent = doubled.join(",");
      }
      return doubled;
    });
}

manipulateArray();