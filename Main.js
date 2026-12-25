
const express = require("express");

const bodyParser = require("body-parser");

const app = express();

const pages = "pages";

app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", function(req, res) {
    res.sendFile(__dirname +  "/Home.html");
});

app.get("/menu", function(req, res) {
    res.sendFile(__dirname +  "/Menu.html");
});

app.get("/orders", function(req, res) {
    res.sendFile(__dirname + "/Orders.html");
});

app.get("/about", function(req, res) {
    res.sendFile(__dirname + "/About.html");
});

app.get("/contact", function(req, res) {
    res.sendFile(__dirname + "/Contact.html");
});
app.post("/contact", function(req, res) {
    const firstName = req.body.firstName;
    const lastName = req.body.lastName;
    const streetAddress = req.body.streetAddress;
    const town = req.body.town;
    const postcode = req.body.postcode;
    const telephone = req.body.telephone;
    const mobile = req.body.mobile;
    const email = req.body.email;

    if (!firstName || !lastName || !streetAddress ||
        !town || !postcode || !telephone ||
        !mobile || !email) {

        return res.status(400).send("Please fill all fields");
    }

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
