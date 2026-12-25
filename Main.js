
const express = require("express");

const bodyParser = require("body-parser");

const app = express();

const pages = "pages";

// USING BODY PARSER
app.use(bodyParser.urlencoded({ extended: true }));

// HOME PAGE
app.get("/", function(req, res) {
    res.sendFile(__dirname +  "/Home.html");
});

// MENU PAGE
app.get("/menu", function(req, res) {
    res.sendFile(__dirname +  "/Menu.html");
});

// ORDERS PAGE
app.get("/orders", function(req, res) {
    res.sendFile(__dirname + "/Orders.html");
});

// ABOUT PAGE
app.get("/about", function(req, res) {
    res.sendFile(__dirname + "/About.html");
});

// CONTACT PAGE
app.get("/contact", function(req, res) {
    res.sendFile(__dirname + "/Contact.html");
});

// PROCESSING POST REQUEST
app.post("/contact", function(req, res) {

    // GETTING DATA FROM THE FORM
    const firstName = req.body.firstName;
    const lastName = req.body.lastName;
    const streetAddress = req.body.streetAddress;
    const town = req.body.town;
    const postcode = req.body.postcode;
    const telephone = req.body.telephone;
    const mobile = req.body.mobile;
    const email = req.body.email;

    // CHECKING FORM DATA
    if (!firstName || !lastName || !streetAddress ||
        !town || !postcode || !telephone ||
        !mobile || !email) {

        return res.status(400).send("Please fill all fields");
    }

    // DISPLAYING SUBMITTED DATA
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Submission Successful</title>
        </head>

        <body>

            <h1>Macmiil Xogtaada Waa La Buuxshay (Your contact details have been submitted successfully)!</h1>

            <h2>Submitted Contact Details</h2>

            <p>First Name: ${firstName}</p>

            <p>Last Name: ${lastName}</p>

            <p>Street Address: ${streetAddress}</p>

            <p>Town / City: ${town}</p>

            <p>Postcode / ZIP Code: ${postcode}</p>

            <p>Telephone: ${telephone}</p>

            <p>Mobile Number: ${mobile}</p>

            <p>Email Address: ${email}</p>

            <br>

            <a href="/contact">Go Back</a>

        </body>
        </html>
    `);

});

app.listen(4000, function() {
    console.log("Started our server on port 4000");
});
