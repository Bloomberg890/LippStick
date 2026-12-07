import express from "express"
import axios from "axios"

const app = express();
const port = 3000;


const category = [
    "lipstick",
    "lip_gloss",
    "liquid",
    "lip_stain"
];

const tag = [
    "Canadian",
    "Natural",
    "Gluten Free",
    "Non-GMO",
    "Peanut Free Product",
    "Vegan",
    "cruelty free",
    "Organic",
    "purpicks",
    "CertClean",
    "Chemical Free",
    "EWG Verified",
    "Hypoallergenic",
    "No Talc"
];

app.use(express.static("public"));
app.use(express.urlencoded({extended : true}));

app.get("/", async (req, res) => {
    try {
        const result = await axios.get("https://makeup-api.herokuapp.com/api/v1/products.json?product_type=lipstick")
        res.render("index.ejs", {content: result.data, category: category, tag: tag});

    } catch (error) {
        res.render("index.ejs", {error: error.message});
    }
})

app.post("/search", async (req, res) => {
    let tags = req.body.tags;
    let categories = req.body.categories;
    console.log(tags);
    console.log(categories);

    try {
        const result = await axios.get("https://makeup-api.herokuapp.com/api/v1/products.json?product_type=lipstick", {
            params : {
                product_category : categories,
                tag : tags,
            }
        })
        res.render("index.ejs", {content: result.data, category: category, tag: tag, categories: categories, tags: tags, search: true});

    } catch (error) {
        res.render("index.ejs", {error: error.message});
    }
})

app.get("/product/:id", async (req, res) => {
    try {
        const result = await axios.get("https://makeup-api.herokuapp.com/api/v1/products/" + req.params.id + ".json")
        res.render("item.ejs", {content: result.data});

    } catch (error) {
        res.render("item.ejs", {error: error.message});
    }
})

app.listen(port, () => {
    console.log("Server has started on " + port);
})