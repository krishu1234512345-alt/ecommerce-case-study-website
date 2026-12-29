# Case Study Website: Amazon India Sales

**Krishna Parekh, MCA**

This project is a website that explains what the data says, with charts you can touch and a slider you can move.

**[Open the interactive guide](https://krishu1234512345-alt.github.io/ecommerce-case-study-website/readme.html)** It explains this project with pictures, small games and a quiz.

**Live website:** https://krishu1234512345-alt.github.io/ecommerce-case-study-website/

**[Watch the video tour of all 7 projects](https://krishu1234512345-alt.github.io/ecommerce-case-study-website/video.html)** (6 minutes, with captions)

[![Video tour: Krishna Parekh, seven data projects](images/video-poster.jpg)](https://krishu1234512345-alt.github.io/ecommerce-case-study-website/video.html)

[![Interactive guide](images/guide.png)](https://krishu1234512345-alt.github.io/ecommerce-case-study-website/readme.html)

## Project definition

A website is a page you open in a browser. This one is like a school project poster, but it can move and answer you. It explains the whole story to someone who has only two minutes.

## Project scope

**It does this**

* Tells the story in simple steps
* Has charts you can point at
* Has a slider to test ideas
* Works on phones and laptops

**It does not do this**

* Does not collect any information about visitors
* Does not sell anything
* Does not need a server program

## The dataset, before any analysis

The data is a long list of orders from one Indian clothing shop on Amazon.in: 1,28,975 rows and 24 columns, from 31 March to 29 June 2022. Each row is one product on a bill. Here are four real rows, with codes in place of the real order numbers:

| Order ID | Date | Status | Fulfilment | Category | Size | Qty | Amount | ship-city |
|---|---|---|---|---|---|---|---|---|
| ORD_000001 | 04-30-22 | Cancelled | Merchant | Set | S | 0 | 647.62 | MUMBAI |
| ORD_000002 | 04-30-22 | Shipped - Delivered to Buyer | Merchant | kurta | 3XL | 1 | 406.0 | BENGALURU |
| ORD_000003 | 04-30-22 | Shipped | Amazon | kurta | XL | 1 | 329.0 | NAVI MUMBAI |
| ORD_000008 | 04-30-22 | Shipped - Delivered to Buyer | Merchant | kurta | S | 1 | 399.0 | HYDERABAD |

Read the first row like this: someone in Mumbai ordered a clothing set in size S for ₹647.62. Then the order was cancelled, so the quantity became 0.

**[DATASET.md](DATASET.md)** explains all 24 columns, the 7 original files and the problems in the raw data.

**Data inside this project:** The file `data/summary.js` has only the totals that the page needs, such as sales for each day and each state. It is about 17 KB, smaller than one photo.

## How it works

1. **Plan.** Decide the most important message.
2. **Build.** HTML puts words and boxes on the page.
3. **Style.** CSS adds colours, sizes and spacing.
4. **Add actions.** JavaScript draws the charts and moves the slider.
5. **Test.** Check it on a small phone screen and a big laptop screen.

## Functions and features

| Part | What it is | What it does for you |
|---|---|---|
| `index.html` | The page itself | Words, headings and boxes |
| `style.css` | The look | Colours, sizes and phone layout |
| `app.js` | The actions | Draws the charts without any library |
| `data/summary.js` | The numbers | The totals the charts use |
| `Slider` | A what-if tool | Shows what fewer cancellations could be worth |

## Languages and tools

| Tool | What it is | Think of it as |
|---|---|---|
| **HTML** | The language for page content | The bones of a body |
| **CSS** | The language for style | The clothes |
| **JavaScript** | The language for actions | The muscles |
| **SVG** | Pictures made of maths | A drawing that never looks blurry |
| **GitHub Pages** | A free home for websites | A free plot of land for your house |

## Use case

* **A busy manager** understands the results in two minutes.
* **A job interviewer** sees Krishna's work without installing anything.
* **A student** learns how the three web languages work together.

## Run it on your laptop

1. Press the green **Code** button on GitHub, then **Download ZIP**. Unzip it.
2. Double click **index.html**. It opens in your browser.

No installation is needed. You can also open the [live website](https://krishu1234512345-alt.github.io/ecommerce-case-study-website/).

## Results

A good page shows the most important number first. Here it says that one order line in seven was cancelled.

![Website](images/hero.png)

## More detail

### Skills shown

* **HTML, CSS and JavaScript** with no framework, library or build step
* **Responsive design:** tested at 360 px and 1280 px wide
* **Accessibility:** semantic HTML, keyboard focus styles, skip link, chart labels, reduced-motion support
* **Performance:** under 50 KB in total before images

## About me

**Krishna Parekh**, Master of Computer Applications (MCA, IGNOU, First Class) and Bachelor of Computer Applications (First Class). Based in Bhavnagar, Gujarat, India. This is an independent portfolio project on public data. It is not connected to Amazon or the seller.

**One dataset, seven projects:** [SQL Analytics](https://github.com/krishu1234512345-alt/ecommerce-sql-analytics) | [Python Data Analysis](https://github.com/krishu1234512345-alt/ecommerce-python-data-analysis) | [Data Science](https://github.com/krishu1234512345-alt/ecommerce-sales-forecasting-ml) | [Excel Dashboard](https://github.com/krishu1234512345-alt/ecommerce-excel-sales-dashboard) | [BI Dashboard](https://github.com/krishu1234512345-alt/ecommerce-streamlit-bi-dashboard) | [Case Study Website](https://github.com/krishu1234512345-alt/ecommerce-case-study-website) | [Android App](https://github.com/krishu1234512345-alt/ecommerce-sales-android-app)
