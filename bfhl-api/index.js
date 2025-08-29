const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

// Your details
const FULL_NAME = "john_doe";   // change to your full name lowercase with underscore
const DOB = "17091999";         // change to ddmmyyyy
const EMAIL = "john@xyz.com";   // change to your email
const ROLL_NUMBER = "ABCD123";  // change to your roll number

function isNumber(str) {
  return !isNaN(str);
}

function alternateCapsReverse(str) {
  let rev = str.split("").reverse().join("");
  let result = "";
  for (let i = 0; i < rev.length; i++) {
    result += i % 2 === 0 ? rev[i].toUpperCase() : rev[i].toLowerCase();
  }
  return result;
}

app.post("/bfhl", (req, res) => {
  try {
    const data = req.body.data;
    if (!Array.isArray(data)) {
      return res.status(400).json({ is_success: false, message: "Invalid input" });
    }

    let odd_numbers = [];
    let even_numbers = [];
    let alphabets = [];
    let special_characters = [];
    let sum = 0;
    let alphaConcat = "";

    data.forEach((item) => {
      if (isNumber(item)) {
        let num = parseInt(item);
        if (!isNaN(num)) {
          if (num % 2 === 0) {
            even_numbers.push(item);
          } else {
            odd_numbers.push(item);
          }
          sum += num;
        }
      } else if (/^[a-zA-Z]+$/.test(item)) {
        alphabets.push(item.toUpperCase());
        alphaConcat += item;
      } else {
        special_characters.push(item);
      }
    });

    const response = {
      is_success: true,
      user_id: `${FULL_NAME}_${DOB}`,
      email: EMAIL,
      roll_number: ROLL_NUMBER,
      odd_numbers,
      even_numbers,
      alphabets,
      special_characters,
      sum: sum.toString(),
      concat_string: alternateCapsReverse(alphaConcat)
    };

    return res.status(200).json(response);
  } catch (error) {
    return res.status(500).json({ is_success: false, message: "Server error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
