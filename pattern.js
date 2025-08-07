for (let i = 1; i <= 5; i++) {
  let row = '';
  for (let j = 1; j <= i; j++) {
    row += '*';
  }
  console.log(row);
}

// Output:
// *  
// ** 
// ***
// ****
// *****

// This code generates a right-angled triangle pattern using asterisks (*).
// The outer loop controls the number of rows, while the inner loop controls the number of asterisks in each row.
// Each row contains a number of asterisks equal to the current row number.// The result is printed to the console, creating a visual representation of the triangle.
// The triangle grows in size with each row, starting from one asterisk in the first row.


for (let i = 5; i >= 1; i--) {
  let row = '';
  for (let j = 1; j <= i; j++) {
    row += '*';
  }
  console.log(row);
}
// Output:
// *****
// ****
// ***
// **
// *
// This code generates an inverted right-angled triangle pattern using asterisks (*).
// The outer loop controls the number of rows, starting from 5 down to 1.
// The inner loop controls the number of asterisks in each row, which decreases with each iteration.
// Each row contains a number of asterisks equal to the current row number, resulting
// in a triangle that shrinks in size with each row.  
// The result is printed to the console, creating a visual representation of the inverted triangle.

for (let i = 1; i <= 5; i++) {
  let row = '';
  for (let j = 1; j <= 5 - i; j++) {
    row += ' ';
  }
  for (let k = 1; k <= i; k++) {
    row += '*';
  }
  console.log(row);
}

// Output:
//     *  
//    **
//   ***
//  ****
// *****
// This code generates a right-angled triangle pattern aligned to the right using asterisks(*).
// The outer loop controls the number of rows, while the first inner loop adds spaces to align the asterisks to the right.
// The second inner loop adds the asterisks for each row, creating the triangle shape.  
// The result is printed to the console, creating a visual representation of the right-aligned triangle.


for (let i = 1; i <= 5; i++) {
  let row = '';
  for (let j = 1; j <= i; j++) {
    row += '*';
  }
  for (let k = 1; k <= 5 - i; k++) {
    row += ' ';
  }
  console.log(row);
}


// Output:
// *    
// **   
// ***  
// **** 
// *****
// This code generates a left-aligned triangle pattern using asterisks (*).
// The outer loop controls the number of rows, while the first inner loop adds the asterisks for each row.
// The second inner loop adds spaces to the right of the asterisks to maintain the triangle shape.
// The result is printed to the console, creating a visual representation of the left-aligned triangle. 

for (let i = 1; i <= 5; i++) {
  let row = '';
  for (let j = 1; j <= 5 - i; j++) {
    row += ' ';
  }
  for (let k = 1; k <= 2 * i - 1; k++) {
    row += '*';
  }
  console.log(row);
}
// Output:
//     *
//    *****
//   *********  
//  ***********
// *************    
// This code generates a pyramid pattern using asterisks (*).
// The outer loop controls the number of rows, while the first inner loop adds spaces to center the asterisks.
// The second inner loop adds the asterisks for each row, with the number of asterisks increasing by two for each subsequent row.
// The result is printed to the console, creating a visual representation of the pyramid shape. 


for (let i = 1; i <= 5; i++) {
  let row = '';
  for (let j = 1; j <= i; j++) {
    row += j;
  }
  console.log(row);
}
// Output:
// 1
// 12
// 123
// 1234
// 12345
// This code generates a pattern of numbers in ascending order for each row.
// The outer loop controls the number of rows, while the inner loop adds numbers from 1 to the current row number.
// Each row contains numbers starting from 1 up to the current row number, creating a visual representation of the pattern.   

for (let i = 5; i >= 1; i--) {
  let row = '';
  for (let j = 1; j <= i; j++) {
    row += j;
  }
  console.log(row);
}
// Output:
// 12345  
// 1234
// 123
// 12
// 1

// This code generates a pattern of numbers in descending order for each row. 
// The outer loop controls the number of rows, starting from 5 down to 1.
// The inner loop adds numbers from 1 to the current row number.  
// Each row contains numbers starting from 1 up to the current row number, creating a visual representation of the pattern in reverse order.


  let count = 1;
for (let i = 1; i <= 4; i++) {
  let row = '';
  for (let j = 1; j <= i; j++) {
    row += count + ' ';
    count++;
  }
  console.log(row);
}

// Output:
// 1
// 2 3
// 4 5 6 7
// 8 9 10 11 12
// This code generates a pattern of numbers where each row contains an increasing sequence of numbers.

// The outer loop controls the number of rows, while the inner loop adds numbers starting from 1 and increments the count for each number added.
// Each row contains a sequence of numbers starting from the last number used in the previous row, creating a visual representation of the pattern. 

for (let i = 1; i <= 5; i++) {
  let row = '';
  for (let j = 1; j <= 5 - i; j++) {
    row += ' ';
  }
  for (let k = 1; k <= i; k++) {
    row += k + ' ';
  }
  console.log(row);
}

// Output:
//     1    
//    1 2
//   1 2 3
//  1 2 3 4
// 1 2 3 4 5


// This code generates a right-aligned triangle pattern of numbers.
// The outer loop controls the number of rows, while the first inner loop adds spaces to align the numbers to the right.
// The second inner loop adds numbers starting from 1 up to the current row number.   
// Each row contains numbers starting from 1 up to the current row number, creating a visual representation of the right-aligned triangle pattern.
for (let i = 1; i <= 5; i++) {
  let row = '';
  for (let j = 1; j <= i; j++) {
    row += j + ' ';
  }
  for (let k = 1; k <= 5 - i; k++) {
    row += ' ';
  }
  console.log(row);
}
// Output:
// 1
// 1 2
// 1 2 3 4
// 1 2 3 4 5
// This code generates a left-aligned triangle pattern of numbers.
// The outer loop controls the number of rows, while the first inner loop adds numbers starting from 1 up to the current row number.
// The second inner loop adds spaces to the right of the numbers to maintain the triangle shape.    
// Each row contains numbers starting from 1 up to the current row number, creating a visual representation of the left-aligned triangle pattern.

// upper half
// You can change this value to generate a larger or smaller diamond
for (let i = 1; i <= 5; i++) {
  let row = '';
  for (let j = 1; j <= 5 - i; j++) row += ' ';
  for (let k = 1; k <= 2 * i - 1; k++) row += '*';
  console.log(row);
}
// lower half
for (let i = 5 - 1; i >= 1; i--) {
  let row = '';
  for (let j = 1; j <= 5 - i; j++) row += ' ';
  for (let k = 1; k <= 2 * i - 1; k++) row += '*';
  console.log(row);
}
// Output:
//   *  
//  *****
// *********
//  *****
//   *  
// This code generates a diamond pattern using asterisks (*).
// The first part of the code creates the upper half of the diamond, where the outer loop controls the number of rows.
// The first inner loop adds spaces to center the asterisks, and the second inner loop adds the asterisks for each row.
// The second part of the code creates the lower half of the diamond, following a similar structure     
// but iterating in reverse order.

for (let i = 1; i <= 5; i++) {
  let row = '';
  for (let j = 1; j <= 5 - i; j++) row += ' ';
  for (let k = 1; k <= 2 * i - 1; k++) row += '*';

  console.log(row);
}
// lower half
for (let i = 5 - 1; i >= 1; i--) {
  let row = '';
  for (let j = 1; j <= 5 - i; j++) row += ' ';
  for (let k = 1; k <= 2 * i - 1; k++) row += '*';
  console.log(row);
}

// Output:
//     *  
//    *****
//   *********
//  ***********
// *************
//  ***********
//   *********
//    *****     
//     *
// This code generates a diamond pattern using asterisks (*).
// The first part of the code creates the upper half of the diamond, where the outer loop controls the number of rows.
// The first inner loop adds spaces to center the asterisks, and the second inner loop adds the asterisks for each row.
// The second part of the code creates the lower half of the diamond, following a similar structure
// but iterating in reverse order.



for (let i = 0; i < 5; i++) {
  let row = '';
  
  // Spaces for alignment
  row += ' '.repeat(5 - i);

  let val = 1;
  for (let j = 0; j <= i; j++) {
    row += val + ' ';
    // Compute next value using combination formula
    val = val * (i - j) / (j + 1);
  }

  console.log(row);
}
// Output:
//     1  
//    1 1
//   1 2 1
//  1 3 3 1
// 1 4 6 4 1
// This code generates Pascal's Triangle, where each number is the sum of the two numbers directly
// above it in the previous row.
// The outer loop controls the number of rows, while the inner loop calculates the values for each    
// row using the combination formula.




for (let i = 1; i <= 5; i++) {
  let row = '';

  // Add spaces
  row += ' '.repeat(5 - i);

  // Increasing numbers
  for (let j = 1; j <= i; j++) {
    row += j;
  }

  // Decreasing numbers
  for (let j = i - 1; j >= 1; j--) {
    row += j;
  }

  console.log(row);
}

// Output:
//     1
//    121
//   12321
//  1234321
// 123454321
// This code generates a pyramid pattern of numbers.
// The outer loop controls the number of rows, while the first inner loop adds increasing numbers from 1 to the current row number.
// The second inner loop adds decreasing numbers from the current row number - 1 back down to 1.


let n = 5;

// Upper Half
for (let i = 1; i <= n; i++) {
  let row = '';
  row += '*'.repeat(i);              // Left wing
  row += ' '.repeat(2 * (n - i));    // Middle spaces
  row += '*'.repeat(i);              // Right wing
  console.log(row);
}

// Lower Half
for (let i = n; i >= 1; i--) {
  let row = '';
  row += '*'.repeat(i);
  row += ' '.repeat(2 * (n - i));
  row += '*'.repeat(i);
  console.log(row);
}

// Output:
// *        *
// **      **
// ***    ***
// ****  ****
// **********
// **********
// ****  ****
// ***    ***
// **      **
// *        *
// This code generates a butterfly pattern using asterisks (*).
// The first part of the code creates the upper half of the butterfly, where the outer loop controls the number of rows.
// The first inner loop adds asterisks for the left wing, the second inner loop
// adds spaces for the middle, and the third inner loop adds asterisks for the right wing.


let rows = 5, cols = 5;

for (let i = 1; i <= rows; i++) {
  let row = '';
  for (let j = 1; j <= cols; j++) {
    // Print * for first/last row or column
    if (i === 1 || i === rows || j === 1 || j === cols) {
      row += '*';
    } else {
      row += ' ';
    }
  }
  console.log(row);
}

// Output:
// *****  
// *   *  
// *   *  
// *   *  
// *****  
// This code generates a hollow rectangle pattern using asterisks (*).
// The outer loop controls the number of rows, while the inner loop controls the number of columns.
// The condition checks if the current position is on the first or last row or column, and prints an asterisk.

