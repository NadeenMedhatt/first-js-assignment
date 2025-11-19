const createCounter = function (init) {
  let num = init;
  return {
    reset: function () {
      num = init;
      return num;
    },
    increment: function () {
      num += 1;
      return num;
    },
    decrement: function () {
      num -= 1;
      return num;
    },
  };
};
const init = 5;
const calls = ['increment', 'reset', 'decrement'];

const counter = createCounter(init);
const result = calls.map((element) => {
  return counter[element]();
});
console.log(result);

