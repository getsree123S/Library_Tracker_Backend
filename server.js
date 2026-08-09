// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// require("dotenv").config();

// const app = express();
 
// app.use(cors());
// app.use(express.json());
// const booksRoutes = require("./routes/books");
// app.use("/api/books", booksRoutes);
//  const loginRoutes = require("./routes/login");
//  app.use("/api/login", loginRoutes);
// // mongoose
// //   .connect(process.env.MONGO_URI)
// //   .then(() => {
// //     console.log("MongoDB connected");
// //   })
// //   .catch((error) => {
// //     console.log("MongoDB connection error:", error);
// //   });
// mongoose.connect(process.env.MONGO_URI)
//   .then(() => {
//     console.log("MongoDB connected");

//     app.listen(5000, () => {
//       console.log("Server running on port 5000");
//     });
//   })
//   .catch((error) => {
//     console.error("MongoDB connection error:", error);
//   });
 
// app.get("/", (req, res) => {
//   res.send("Library Tracker Backend is running");
// });

 
// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });



const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Books
const booksRoutes = require("./routes/books");
app.use("/api/books", booksRoutes);

// Login
const loginRoutes = require("./routes/login");
app.use("/api/auth", loginRoutes);

// Home
app.get("/", (req, res) => {
  res.send("Library Tracker Backend is running");
});

// MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");

    app.listen(process.env.PORT || 5000, () => {
      console.log("Server running on port 5000");
    });
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error);
  });