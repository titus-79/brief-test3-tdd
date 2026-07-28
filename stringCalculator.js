function add(numbers) {
  if (numbers === null || numbers === undefined || numbers.length === 0) return 0;

  let delimiter = /[,\n\r]/;
  let numbersToProcess = numbers;

  if (numbers.startsWith("//")) {
    const delimiterEndIndex = numbers.indexOf("\n");
    const customDelimiter = numbers.substring(2, delimiterEndIndex);
    const escapedDelimiter = customDelimiter.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    delimiter = new RegExp(`[${escapedDelimiter}\n\r]`);
    numbersToProcess = numbers.substring(delimiterEndIndex + 1);
  } else if (/,\n/.test(numbers)) {
    throw new Error("Format invalide : virgule suivie d'un saut de ligne");
  }

  const array = numbersToProcess.split(delimiter);
  let result = 0;
  const isNegative = false
  const listOfNegativeNumber =[]
  for (const number of array) {
    if (number < 0) {
        isNegative = true;
        listOfNegativeNumber.push(number)
    }
    result = result + Number(number);
  }
  const exceptionMessage = "negatives not allowed"
  if (isNegative === true) {
    throw new error(exceptionMessage,listOfNegativeNumber)
  }

  return result;
}

module.exports = add;