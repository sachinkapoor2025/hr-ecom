/** Copy and in-content links from the UsaRakhi content document. Do not add other internal links on these pages. */
export type SheetLink = { phrase: string; href: string };

export type SheetSection = {
  heading: string;
  paragraphs: string[];
  items: string[];
  afterItems: string[];
};

export type SheetArticle = {
  path: string;
  title: string;
  description: string;
  h1: string;
  paragraphs: string[];
  sections: SheetSection[];
  faqs: { q: string; a: string }[];
  links: SheetLink[];
};

export const sheetArticles: Record<string, SheetArticle> = {
  "/flower-to-usa": {
    "path": "/flower-to-usa",
    "title": "Send Flowers to USA from India | Flower Delivery USA | UsaRakhi",
    "description": "Send flowers to the USA from India or anywhere. Bouquets and Christmas arrangements packed in the USA and shipped as domestic parcels. Pay in USD or INR.",
    "h1": "Send Flowers to USA",
    "paragraphs": [
      "Flowers say what a phone call sometimes cannot. When someone you love lives in the United States, a bouquet at their door can turn an ordinary afternoon into a memory. With UsaRakhi, you can send flowers to USA from India or from any other country: choose an arrangement, enter the recipient's US address, and we pack it in the United States and ship it as a domestic parcel.",
      "Many people like to add something sweet, so it is worth looking at cakes to USA and gourmet hampers to USA before you check out. How shipping works for each type of gift is set out in the shipping policy."
    ],
    "sections": [
      {
        "heading": "Flower Arrangements You Can Send to the USA",
        "paragraphs": [
          "The catalog changes through the year, and every card shows the arrangement that gets packed. At the moment you can choose from:"
        ],
        "items": [
          "Everyday bouquets such as Sweet Moments Bouquet, Blush & Bloom Bouquet, Pink Love Bouquet and Love in Full Bloom.",
          "Bright, cheerful arrangements such as Summer Sunshine, Color Splash Bouquet and Golden Sunset Blooms.",
          "Flowers with chocolate, such as Love Bloom & Chocolate, for people who would like both.",
          "Christmas arrangements such as Christmas Cottage Charm, Crimson Christmas and Peppermint Striped Stargazer Lilies."
        ],
        "afterItems": [
          "Open an arrangement before you add it to the cart. The product page lists the flowers, whether a vase is included and whether the arrangement is fresh or a lasting display. Luxury Bloom Vase Hamper is labelled (Not Real) because it is an artificial arrangement."
        ]
      },
      {
        "heading": "How Flower Delivery in the USA Works",
        "paragraphs": [
          "Every arrangement is packed in the United States, so there is no international customs shipment for the recipient. Flowers are in transit for about 5 business days after the order leaves our team, and the cart shows the shipping amount before you pay. Flower arrangements are charged $5 each when that flower rate applies.",
          "Most orders are prepared on the same business day or the next one, and weekends are not processing days. A rural route or a missing apartment number can add time, and we do not guarantee a specific calendar date, so enter the full address with the apartment or unit number and a phone number."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "Order Flowers Online from India",
        "paragraphs": [
          "You do not need to be in the same country to send a bouquet. Choose an arrangement, add it to the cart, enter the recipient's street address, city, state and ZIP, and pay in USD or INR. Payment is by Razorpay, including UPI, or by USD card through Stripe. If you are ordering from India and want to see the whole process, the guide to ordering from India explains how checkout works for an order placed abroad."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "Flowers for Every Occasion",
        "paragraphs": [
          "A birthday, an anniversary, a housewarming or a quiet thank-you all deserve flowers. Winter brings its own choices: the Christmas arrangements are collected under Christmas gifts to USA , and romantic bouquets for February follow in the Valentine's Day range.",
          "The weeks before Christmas, New Year and Valentine's Day are busy for carriers, and a winter storm or a holiday closure can move an arrival past the usual estimate. Order several business days before the date that matters."
        ],
        "items": [],
        "afterItems": []
      }
    ],
    "faqs": [
      {
        "q": "Can I send flowers to the USA from India?",
        "a": "Yes. Place the order on UsaRakhi and enter a United States delivery address. The arrangement is packed in the United States and shipped inside the country."
      },
      {
        "q": "How long does flower delivery in the USA take?",
        "a": "Flower transit is about 5 business days after the order leaves our team. Checkout shows the estimate for the address you enter. We do not guarantee a specific calendar date."
      },
      {
        "q": "How much does it cost to ship flowers?",
        "a": "Flower arrangements are charged $5 each when that flower rate applies. The cart shows the shipping amount before you pay."
      },
      {
        "q": "Are all of the flowers fresh?",
        "a": "Read the product name and description. Luxury Bloom Vase Hamper (Not Real) is an artificial arrangement, and other listings describe the flowers in that bouquet."
      },
      {
        "q": "Will my bouquet look exactly like the photo?",
        "a": "Seasonal flowers can vary in size, shape and colour when the product page says so. The title is the arrangement that gets packed."
      },
      {
        "q": "Can I send flowers together with a cake or a hamper?",
        "a": "Yes. Add them to the same cart. Each gift keeps its own shipping charge, and the cart adds them together before you pay."
      }
    ],
    "links": [
      {
        "phrase": "Christmas gifts to USA",
        "href": "/christmas-gifts-to-usa"
      }
    ]
  },
  "/cakes-to-usa": {
    "path": "/cakes-to-usa",
    "title": "Send Cake to USA from India | Cake Delivery USA | UsaRakhi",
    "description": "Send cake to the USA online: cheesecakes, red velvet, carrot, tiramisu and brownie cake. Choose Next Day, 2nd Day or Saturday Next Day delivery at checkout.",
    "h1": "Send Cakes to USA",
    "paragraphs": [
      "Some celebrations are only complete with a cake. If a birthday, an anniversary or a family milestone is happening in the United States and you are not there, UsaRakhi helps you send a cake to USA from India or anywhere else. Choose a cake, enter the recipient's US address and pick a delivery method at checkout; the cake is packed in the United States and shipped inside the country.",
      "A cake sits well beside a bouquet from our flowers to USA range or a box from the gourmet hampers to USA, and each one is charged for shipping separately, which the cart adds up before you pay."
    ],
    "sections": [
      {
        "heading": "Cakes You Can Send to the USA",
        "paragraphs": [
          "The current catalog is a small, carefully chosen range:"
        ],
        "items": [
          "New York Cheesecake, a classic that suits birthdays and dinners alike.",
          "Cookies and Cream Cheesecake, for people who love a creamy dessert.",
          "Carrot Cake, a comforting choice for family gatherings.",
          "Tiramisu Classico Cake, for anyone who enjoys coffee-flavoured sweets.",
          "Red Velvet Chocolate Cake, a favourite for anniversaries and romantic occasions.",
          "Triple Chocolate Enrobed Brownie Cake, for serious chocolate lovers."
        ],
        "afterItems": [
          "Open a cake to read its size and ingredients. The New York Cheesecake listing, for example, is a 7-inch cake and lists milk, wheat, soy and eggs."
        ]
      },
      {
        "heading": "How Cake Delivery in the USA Works",
        "paragraphs": [
          "Cakes are the only gift where you choose the delivery method yourself. At checkout, pick one method per cake: Next Day, 2nd Day or Saturday Next Day. Saturday 2nd Day is not offered. The price of each method is shown at checkout, and the arrival estimate includes packing time plus the method you select.",
          "Most orders are prepared on the same business day or the next, and weekends are not processing days. Delivery is a separate charge and is not covered by the free-shipping rule that applies to UsaRakhi gifts, so the cart will show it clearly before you pay."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "Cakes for Birthdays, Anniversaries and the Festive Season",
        "paragraphs": [
          "Cheesecake and red velvet are popular for birthdays and anniversaries, and the New York Cheesecake is also a natural choice for the party at the end of the year, which you can plan under New Year gifts to USA . A printed note can be added when checkout offers one."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "Ordering a Cake from India",
        "paragraphs": [
          "Add the cake to your cart, enter the US street address with the apartment or unit number and a phone number, and pay in USD or INR. If you are ordering from India, the cake still ships inside the United States to the address you enter, so there is no international parcel for the recipient to clear."
        ],
        "items": [],
        "afterItems": []
      }
    ],
    "faqs": [
      {
        "q": "Can I send a cake to the USA from India?",
        "a": "Yes. Place the order on UsaRakhi and enter a United States address. The cake is packed in the United States and delivered inside the country."
      },
      {
        "q": "Is cake delivery included in the cake price?",
        "a": "No. The card price is the cake. Delivery is chosen at checkout: Next Day, 2nd Day or Saturday Next Day."
      },
      {
        "q": "Can I send a cake to any US state?",
        "a": "Yes. Cakes ship to United States addresses. The method you select at checkout sets the delivery estimate."
      },
      {
        "q": "What if I also order flowers or a hamper?",
        "a": "Cake delivery is charged separately and added to the flower or hamper shipping in that order. The cart shows each charge before you pay."
      },
      {
        "q": "Where are the ingredients and allergens listed?",
        "a": "On the product page for that cake. Check the listing if the recipient has a food allergy."
      },
      {
        "q": "Can I send a cake on a Saturday?",
        "a": "Choose Saturday Next Day at checkout if you want a Saturday arrival. Saturday 2nd Day is not offered, and no calendar date is guaranteed."
      },
      {
        "q": "Can I add a message to the cake?",
        "a": "A printed note can be added when checkout offers one for that product."
      }
    ],
    "links": [
      {
        "phrase": "flowers to USA",
        "href": "/flower-to-usa"
      },
      {
        "phrase": "New Year gifts to USA",
        "href": "/new-year-gifts-to-usa"
      }
    ]
  },
  "/hampers-to-usa": {
    "path": "/hampers-to-usa",
    "title": "Send Gift Hampers to USA | Gourmet & Chocolate Hampers | UsaRakhi",
    "description": "Send gourmet hampers, chocolate boxes and Christmas hampers to the USA. Packed in the USA and delivered as domestic parcels in about 5 business days.",
    "h1": "Send Gift Hampers to USA",
    "paragraphs": [
      "A hamper says \"I thought about you\" in a way few gifts can. It arrives packed and ready, it looks generous, and it gives a family something to share. With UsaRakhi, you can send gift hampers to USA from India or anywhere else, and we pack them in the United States and send them as domestic parcels.",
      "If you are putting together a bigger surprise, hampers go beautifully with flowers to USA and cakes to USA, and each gift keeps its own shipping charge so the total in your cart is always clear."
    ],
    "sections": [
      {
        "heading": "Gourmet and Chocolate Hampers You Can Send",
        "paragraphs": [
          "A hamper is a packed assortment, and the product page lists what is inside. The everyday range includes:"
        ],
        "items": [
          "Festive Flavors Collection and Festive Flavors & Gold, curated festive assortments.",
          "Happy Candy Box and The Ultimate Chocolate Treat, for people with a sweet tooth.",
          "Gourmet Bliss Gift Basket, a gourmet basket for families and friends."
        ],
        "afterItems": []
      },
      {
        "heading": "Christmas Hampers and Holiday Gift Baskets",
        "paragraphs": [
          "For the festive season, the catalog adds Christmas hampers: Merry Strawberry Chocolate Box, The Holiday Dessert Tower, The Holiday Sweet Collection, The Christmas Cozy Treats Basket and Christmas Treat Delight - 15 Pieces. You will find them gathered with other seasonal gifts under Christmas gifts to USA , and the same hampers also suit a year-end party planned from New Year gifts to USA."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "Hamper Shipping and Delivery",
        "paragraphs": [
          "Hamper transit is about 5 business days after the order leaves our team. Festive Flavors Collection ships for $15.84 and Festive Flavors & Gold for $15.85. Happy Candy Box, The Ultimate Chocolate Treat and Gourmet Bliss Gift Basket include free shipping, and the other hampers show their shipping charge in the cart before you pay.",
          "We do not guarantee a specific calendar date. Most orders are prepared the same business day or the next, weekends are not processing days, and a rural route or a missing apartment number can add time."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "How to Choose a Hamper",
        "paragraphs": [
          "Think about who is opening it. A chocolate hamper suits a friend or a child, a gourmet basket suits parents and hosts, and a festive collection suits a family gathering. Read the product page to see the items and brands packed, and check the listing if anyone has a food allergy."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "Order a Gift Hamper from India",
        "paragraphs": [
          "Choose a hamper, add it to the cart and enter the recipient's US address. Payment is in USD or INR, and an order placed from India is still packed in the United States and delivered inside the country."
        ],
        "items": [],
        "afterItems": []
      }
    ],
    "faqs": [
      {
        "q": "What is inside a hamper?",
        "a": "The product page for that hamper lists the packed items. Weights and brands are only what that listing states."
      },
      {
        "q": "Which hampers include free shipping?",
        "a": "Happy Candy Box, The Ultimate Chocolate Treat and Gourmet Bliss Gift Basket include free shipping. Festive Flavors Collection and Festive Flavors & Gold have their own shipping amounts."
      },
      {
        "q": "Can I send a hamper from India to a US address?",
        "a": "Yes. Enter the United States delivery address at checkout. The hamper is packed in the United States and shipped domestically."
      },
      {
        "q": "How long does a hamper take to arrive?",
        "a": "Hamper transit is about 5 business days after the order leaves our team. Checkout shows the estimate for the address you enter."
      },
      {
        "q": "Are Christmas hampers available all year?",
        "a": "The Christmas hampers belong to the festive season and the catalog changes, so check the page for what is currently listed."
      },
      {
        "q": "Can I send a hamper with flowers or a cake?",
        "a": "Yes. Add them to the same cart. Each gift keeps its own shipping charge, and the cart adds them together before you pay."
      },
      {
        "q": "What if the recipient has a food allergy?",
        "a": "Check the ingredients and allergen information on the product page before ordering."
      }
    ],
    "links": [
      {
        "phrase": "Christmas gifts to USA",
        "href": "/christmas-gifts-to-usa"
      }
    ]
  },
  "/": {
    "path": "/",
    "title": "Send Gifts to USA from India | Online Gift Delivery USA | UsaRakhi",
    "description": "Send gifts to the USA from India or anywhere: flowers, cakes, gourmet hampers, Christmas and New Year gifts. Packed in the USA and shipped as domestic parcels. Pay in USD or INR.",
    "h1": "Send Gifts to USA from India",
    "paragraphs": [
      "Being far from the people you love should not mean missing the moments that matter. UsaRakhi helps you send gifts to USA from India or from any other country: pick a gift, enter the recipient's US address, and we pack it in the United States and ship it as a domestic parcel. There is no international customs shipment for your family or friends to clear.",
      "Whether it is a birthday, an anniversary, a festival or just a good day to say thank you, you can choose a gift online and pay in USD or INR. If you want something fresh, it only takes a few minutes to send flowers to USA and have them arrive at the recipient's door."
    ],
    "sections": [
      {
        "heading": "Gifts You Can Send to the USA",
        "paragraphs": [
          "The catalog changes through the year, and every product page shows exactly what gets packed. At the moment our gifts fall into three simple groups:"
        ],
        "items": [
          "Flowers: everyday bouquets, bright seasonal arrangements, flowers with chocolate and Christmas arrangements.",
          "Cakes: cheesecakes, red velvet, carrot cake, tiramisu and brownie cake. At checkout you choose next-business-day, second-business-day, or Saturday delivery. Each option’s price is shown before you pay, and we do not promise a specific calendar date.",
          "Hampers: gourmet baskets, chocolate boxes and festive collections that arrive packed and ready to share."
        ],
        "afterItems": []
      },
      {
        "heading": "Christmas and New Year Gifts to USA",
        "paragraphs": [
          "The festive season is the busiest time to send a gift overseas. Our range of Christmas gifts to USA brings together Christmas flower arrangements and holiday hampers. Order several business days before the date that matters, because carriers are at their busiest in these weeks."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "How Gift Delivery in the USA Works",
        "paragraphs": [
          "Every gift is packed in the United States, so it travels as a domestic parcel rather than an international shipment. Flowers and hampers are in transit for about 5 business days after the order leaves our team, and cakes use the delivery method you choose at checkout. Most orders are prepared on the same business day or the next, and weekends are not processing days. For a family to share, a gift hamper to USA is often the easiest choice, because it arrives packed and ready.",
          "The cart shows the shipping amount for each gift before you pay. We do not guarantee a specific calendar date, so enter the full address with the apartment or unit number and a phone number to avoid delays. Our shipping policy explains how shipping works for each type of gift."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "Order Gifts Online from India",
        "paragraphs": [
          "You do not need to be in the same country as the person you are gifting. Choose a gift, add it to the cart, enter the recipient's street address, city, state and ZIP, and pay in USD or INR. Payment is by Razorpay, including UPI, or by USD card through Stripe. The guide to ordering from India explains how checkout works for an order placed abroad. Planning a party for the end of the year? Have a look at our ideas for New Year gifts to USA ."
        ],
        "items": [],
        "afterItems": []
      }
    ],
    "faqs": [
      {
        "q": "Can I send gifts to the USA from India?",
        "a": "Yes. Place the order on UsaRakhi and enter a United States delivery address. The gift is packed in the United States and shipped inside the country."
      },
      {
        "q": "What gifts can I send to the USA?",
        "a": "You can send flowers, cakes and gift hampers, including Christmas and New Year gifts. Open a product page to see exactly what is packed."
      },
      {
        "q": "How long does delivery in the USA take?",
        "a": "Flowers and hampers are in transit for about 5 business days after the order leaves our team. For cakes, choose next-business-day, second-business-day, or Saturday delivery at checkout. We do not guarantee a specific calendar date."
      },
      {
        "q": "Will the recipient have to pay customs or import duty?",
        "a": "No. Gifts are packed in the United States and shipped as domestic parcels, so there is no international customs shipment for the recipient."
      },
      {
        "q": "Can I pay in Indian rupees?",
        "a": "Yes. You can pay in USD or INR. Payment is by Razorpay, including UPI, or by USD card through Stripe."
      },
      {
        "q": "Can I send more than one gift in the same order?",
        "a": "Yes. Add flowers, a cake and a hamper to the same cart. Each gift keeps its own shipping charge, and the cart adds them together before you pay."
      },
      {
        "q": "How early should I order for Christmas or New Year?",
        "a": "Order several business days before the date that matters. The weeks before Christmas and New Year are busy for carriers, and a winter storm or a holiday closure can move an arrival past the usual estimate."
      }
    ],
    "links": [
      {
        "phrase": "send flowers to USA",
        "href": "/flower-to-usa"
      },
      {
        "phrase": "cakes to USA",
        "href": "/cakes-to-usa"
      },
      {
        "phrase": "Christmas gifts to USA",
        "href": "/christmas-gifts-to-usa"
      },
      {
        "phrase": "gift hamper to USA",
        "href": "/hampers-to-usa"
      },
      {
        "phrase": "New Year gifts to USA",
        "href": "/new-year-gifts-to-usa"
      }
    ]
  },
  "/christmas-gifts-to-usa": {
    "path": "/christmas-gifts-to-usa",
    "title": "Christmas Gifts to USA from India | Send Christmas Gifts | UsaRakhi",
    "description": "Send Christmas gifts to the USA from India or anywhere: Christmas flowers, holiday hampers and festive treats. Packed in the USA and shipped as domestic parcels. Pay in USD or INR.",
    "h1": "Send Christmas Gifts to USA",
    "paragraphs": [
      "Christmas is the season when distance feels the longest. If your family or friends are celebrating in the United States and you are not there, a gift at the door lets them know you are thinking of them. With UsaRakhi, you can send Christmas gifts to USA from India or from any other country: choose a gift, enter the recipient's US address, and we pack it in the United States and ship it as a domestic parcel.",
      "This page brings together our festive range of Christmas flowers and holiday hampers. If you also want a dessert for the holiday dinner, you can add cakes to USA to the same cart, and each gift keeps its own shipping charge, which the cart adds up before you pay."
    ],
    "sections": [
      {
        "heading": "Christmas Flowers to USA",
        "paragraphs": [
          "A Christmas arrangement brings colour to the holiday table. The festive flowers currently listed include:"
        ],
        "items": [
          "Christmas Cottage Charm, a cosy seasonal arrangement for the holiday home.",
          "Crimson Christmas, in the deep reds that say Christmas at a glance.",
          "Peppermint Striped Stargazer Lilies, a striking choice for anyone who loves fragrant lilies."
        ],
        "afterItems": [
          "Open an arrangement before you add it to the cart. The product page lists the flowers and whether a vase is included. If you want to see more bouquets, you can send Christmas flowers to USA from the same collection as our everyday arrangements."
        ]
      },
      {
        "heading": "Christmas Hampers and Holiday Gift Baskets",
        "paragraphs": [
          "A hamper arrives packed and ready, and it gives the whole family something to share on Christmas morning. The festive hampers currently listed include:"
        ],
        "items": [
          "Merry Strawberry Chocolate Box, for anyone who loves chocolate with fruit.",
          "The Holiday Dessert Tower, a generous dessert gift for a gathering.",
          "The Holiday Sweet Collection, an assortment of seasonal sweets.",
          "The Christmas Cozy Treats Basket, a comforting basket for a winter evening.",
          "Christmas Treat Delight - 15 Pieces, a box of treats that is easy to share."
        ],
        "afterItems": [
          "The product page for each hamper lists the packed items, so check it if anyone has a food allergy. If you would like a wider choice, you can also order a Christmas gift hamper to USA from the everyday gourmet range."
        ]
      },
      {
        "heading": "How Christmas Gift Delivery in the USA Works",
        "paragraphs": [
          "Every Christmas gift is packed in the United States, so there is no international customs shipment for the recipient. Flowers and hampers are in transit for about 5 business days after the order leaves our team, and flower arrangements are charged $5 each when that flower rate applies. The cart shows the shipping amount before you pay.",
          "Most orders are prepared on the same business day or the next, and weekends are not processing days. The weeks before Christmas are the busiest of the year for carriers, and a winter storm or a holiday closure can move an arrival past the usual estimate. We do not guarantee a specific calendar date, so order well ahead of December 25 and enter the full address with the apartment or unit number and a phone number."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "Order Christmas Gifts Online from India",
        "paragraphs": [
          "Choose a gift, add it to the cart, enter the recipient's street address, city, state and ZIP, and pay in USD or INR. Payment is by Razorpay, including UPI, or by USD card through Stripe. An order placed from India is still packed in the United States and delivered inside the country. If you are planning a year-end surprise as well, see our ideas for New Year gifts to USA ."
        ],
        "items": [],
        "afterItems": []
      }
    ],
    "faqs": [
      {
        "q": "Can I send Christmas gifts to the USA from India?",
        "a": "Yes. Place the order on UsaRakhi and enter a United States delivery address. The gift is packed in the United States and shipped inside the country."
      },
      {
        "q": "What Christmas gifts can I send to the USA?",
        "a": "You can send Christmas flower arrangements, holiday hampers and treat baskets, along with cakes that suit a festive meal. The catalog changes, so check the page for what is currently listed."
      },
      {
        "q": "How long does Christmas gift delivery in the USA take?",
        "a": "Flowers and hampers are in transit for about 5 business days after the order leaves our team. Cakes use the delivery method you choose at checkout. We do not guarantee a specific calendar date."
      },
      {
        "q": "When should I order so my gift arrives before Christmas?",
        "a": "Order several business days before the date that matters, and earlier is better. Carriers are very busy in December, and weather or holiday closures can add time."
      },
      {
        "q": "How much does it cost to ship Christmas gifts?",
        "a": "Flower arrangements are charged $5 each when that flower rate applies. Hampers show their own shipping amount, and some include free shipping. The cart shows every charge before you pay."
      },
      {
        "q": "Can I send Christmas flowers together with a hamper or a cake?",
        "a": "Yes. Add them to the same cart. Each gift keeps its own shipping charge, and the cart adds them together before you pay."
      },
      {
        "q": "Will the recipient have to pay customs or import duty?",
        "a": "No. Gifts are packed in the United States and shipped as domestic parcels, so there is no international customs shipment for the recipient."
      }
    ],
    "links": [
      {
        "phrase": "cakes to USA",
        "href": "/cakes-to-usa"
      },
      {
        "phrase": "send Christmas flowers to USA",
        "href": "/flower-to-usa"
      },
      {
        "phrase": "Christmas gift hamper to USA",
        "href": "/hampers-to-usa"
      },
      {
        "phrase": "New Year gifts to USA",
        "href": "/new-year-gifts-to-usa"
      }
    ]
  },
  "/new-year-gifts-to-usa": {
    "path": "/new-year-gifts-to-usa",
    "title": "New Year Gifts to USA from India | Send New Year Gifts | UsaRakhi",
    "description": "Send New Year gifts to the USA from India or anywhere: cakes, gourmet hampers and bright bouquets. Packed in the USA and shipped as domestic parcels. Pay in USD or INR.",
    "h1": "Send New Year Gifts to USA",
    "paragraphs": [
      "A new year deserves a good start, and a thoughtful gift is a lovely way to begin it. If someone you care about is celebrating in the United States, UsaRakhi lets you send New Year gifts to USA from India or from any other country. Choose a gift, enter the recipient's US address, and we pack it in the United States and ship it as a domestic parcel.",
      "From a cake for the countdown party to a hamper for the family, this page collects gifts that suit the year-end celebration. If you are still shopping for the days before it, take a look at our Christmas gifts to USA ."
    ],
    "sections": [
      {
        "heading": "New Year Cakes to USA",
        "paragraphs": [
          "A cake is the natural centre of a party at the end of the year, and you can order New Year cakes to USA in several flavours. Popular choices include:"
        ],
        "items": [
          "New York Cheesecake, a classic that suits a midnight toast and a family dinner alike.",
          "Tiramisu Classico Cake, for anyone who enjoys coffee-flavoured sweets.",
          "Red Velvet Chocolate Cake, a favourite for celebrations.",
          "Triple Chocolate Enrobed Brownie Cake, for serious chocolate lovers."
        ],
        "afterItems": [
          "Cakes are the only gift where you choose the delivery method yourself: Next Day, 2nd Day or Saturday Next Day. Delivery is charged separately and the price of each method is shown at checkout."
        ]
      },
      {
        "heading": "New Year Hampers and Gift Baskets",
        "paragraphs": [
          "A hamper gives a family something to share while they celebrate. Good picks for a year-end party include Festive Flavors Collection and Festive Flavors & Gold, and Happy Candy Box, The Ultimate Chocolate Treat and Gourmet Bliss Gift Basket for people with a sweet tooth. Check the product page to see the items packed, and look at the listing if anyone has a food allergy. You can see the whole range if you want to send a New Year gift hamper to USA ."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "How New Year Gift Delivery in the USA Works",
        "paragraphs": [
          "Every gift is packed in the United States, so there is no international customs shipment for the recipient. Flowers and hampers are in transit for about 5 business days after the order leaves our team, and cakes use the delivery method you choose at checkout. Most orders are prepared on the same business day or the next, and weekends are not processing days.",
          "The days around Christmas and New Year are busy for carriers, and a winter storm or a holiday closure can move an arrival past the usual estimate. We do not guarantee a specific calendar date, so order several business days before the date that matters and enter the full address with the apartment or unit number and a phone number."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "Order New Year Gifts Online from India",
        "paragraphs": [
          "Add your gifts to the cart, enter the recipient's street address, city, state and ZIP, and pay in USD or INR. Payment is by Razorpay, including UPI, or by USD card through Stripe. An order placed from India is still packed in the United States and delivered inside the country. Many people add fresh blooms to a New Year order, and you can send flowers to USA in the same cart."
        ],
        "items": [],
        "afterItems": []
      }
    ],
    "faqs": [
      {
        "q": "Can I send New Year gifts to the USA from India?",
        "a": "Yes. Place the order on UsaRakhi and enter a United States delivery address. The gift is packed in the United States and shipped inside the country."
      },
      {
        "q": "What New Year gifts can I send to the USA?",
        "a": "You can send cakes, gourmet and chocolate hampers, and bouquets. Open a product page to see exactly what is packed, because the catalog changes through the year."
      },
      {
        "q": "How long does New Year gift delivery in the USA take?",
        "a": "Flowers and hampers are in transit for about 5 business days after the order leaves our team. Cakes use the delivery method you choose at checkout: Next Day, 2nd Day or Saturday Next Day. We do not guarantee a specific calendar date."
      },
      {
        "q": "Can I send a cake for New Year's Eve?",
        "a": "Yes. Choose a cake and pick Next Day, 2nd Day or Saturday Next Day at checkout. The arrival estimate includes packing time plus the method you select, and no calendar date is guaranteed."
      },
      {
        "q": "How early should I order New Year gifts?",
        "a": "Order several business days before the date that matters. Carriers are busy around the holidays, and weather or closures can add time."
      },
      {
        "q": "Can I send a hamper with flowers or a cake?",
        "a": "Yes. Add them to the same cart. Each gift keeps its own shipping charge, and the cart adds them together before you pay."
      },
      {
        "q": "What if the recipient has a food allergy?",
        "a": "Check the ingredients and allergen information on the product page before ordering."
      }
    ],
    "links": [
      {
        "phrase": "Christmas gifts to USA",
        "href": "/christmas-gifts-to-usa"
      },
      {
        "phrase": "New Year cakes to USA",
        "href": "/cakes-to-usa"
      },
      {
        "phrase": "New Year gift hamper to USA",
        "href": "/hampers-to-usa"
      },
      {
        "phrase": "send flowers to USA",
        "href": "/flower-to-usa"
      }
    ]
  },
  "/valentines-day-gifts-to-usa": {
    "path": "/valentines-day-gifts-to-usa",
    "title": "Valentine's Day Gifts to USA from India | Send Valentine Gifts | UsaRakhi",
    "description": "Send Valentine's Day gifts to the USA from India or anywhere: romantic flowers, red velvet cake, chocolate hampers and gourmet baskets. Packed in the USA and shipped as domestic parcels. Pay in USD or INR.",
    "h1": "Send Valentine's Day Gifts to USA",
    "paragraphs": [
      "Valentine's Day on February 14 is the day when being apart feels the hardest. If the person you love lives in the United States, a gift at their door can say what a phone call cannot. With UsaRakhi, you can send Valentine's Day gifts to USA from India or from any other country: choose a gift, enter the recipient's US address, and we pack it in the United States and ship it as a domestic parcel.",
      "Whether it is a partner, a spouse or a friend you want to surprise, you can pick flowers, a cake or a hamper in one place and pay in USD or INR. Many people also start early with the gifts of Valentine's week, which runs from Rose Day on February 7 to Kiss Day on February 13."
    ],
    "sections": [
      {
        "heading": "Valentine's Day Flowers to USA",
        "paragraphs": [
          "Flowers are the classic romantic gesture, and a bouquet arrives looking like a celebration. Open an arrangement before you add it to the cart, because the product page lists the flowers and whether a vase is included. Romantic choices currently listed include:"
        ],
        "items": [
          "Love in Full Bloom, a full bouquet for a grand gesture.",
          "Pink Love Bouquet, a soft and affectionate arrangement.",
          "Blush & Bloom Bouquet, in gentle blush tones.",
          "Love Bloom & Chocolate, for someone who would like flowers and chocolate together."
        ],
        "afterItems": [
          "The catalog changes through the year, so check each listing for what gets packed. If you would like to send Valentine's Day flowers to USA , browse the full collection and choose the arrangement that suits the person."
        ]
      },
      {
        "heading": "Valentine's Day Cakes and Chocolate Gifts",
        "paragraphs": [
          "A cake turns a quiet dinner into a celebration. Popular choices for Valentine's Day include:"
        ],
        "items": [
          "Red Velvet Chocolate Cake, a favourite for anniversaries and romantic occasions.",
          "Triple Chocolate Enrobed Brownie Cake, for serious chocolate lovers.",
          "New York Cheesecake, a classic that suits a dinner for two.",
          "Tiramisu Classico Cake, for anyone who enjoys coffee-flavoured sweets."
        ],
        "afterItems": [
          "Cakes are the only gift where you choose the delivery method yourself: Next Day, 2nd Day or Saturday Next Day. Open a cake to read its size and ingredients before you order."
        ]
      },
      {
        "heading": "Valentine's Day Hampers and Gift Baskets",
        "paragraphs": [
          "A hamper looks generous and gives a couple something to share. The Ultimate Chocolate Treat and Happy Candy Box suit people with a sweet tooth, and Gourmet Bliss Gift Basket is a gourmet basket for sharing. All three include free shipping. The product page lists the packed items, so check it if anyone has a food allergy, and see the full range if you want to send a Valentine's Day gift hamper to USA ."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "How Valentine's Day Gift Delivery in the USA Works",
        "paragraphs": [
          "Every gift is packed in the United States, so there is no international customs shipment for the recipient. Flowers and hampers are in transit for about 5 business days after the order leaves our team, and flower arrangements are charged $5 each when that flower rate applies. The cart shows the shipping amount before you pay.",
          "Most orders are prepared on the same business day or the next, and weekends are not processing days. The days before Valentine's Day are very busy for carriers, and a winter storm can move an arrival past the usual estimate. We do not guarantee a specific calendar date, so order several business days before February 14 and enter the full address with the apartment or unit number and a phone number."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "Order Valentine's Day Gifts Online from India",
        "paragraphs": [
          "Choose a gift, add it to the cart, enter the recipient's street address, city, state and ZIP, and pay in USD or INR. Payment is by Razorpay, including UPI, or by USD card through Stripe. An order placed from India is still packed in the United States and delivered inside the country. A bouquet and a Valentine's Day cake to USA can go in the same cart, and each gift keeps its own shipping charge."
        ],
        "items": [],
        "afterItems": []
      }
    ],
    "faqs": [
      {
        "q": "Can I send Valentine's Day gifts to the USA from India?",
        "a": "Yes. Place the order on UsaRakhi and enter a United States delivery address. The gift is packed in the United States and shipped inside the country."
      },
      {
        "q": "What Valentine's Day gifts can I send to the USA?",
        "a": "You can send romantic bouquets, flowers with chocolate, cakes and gourmet or chocolate hampers. Open a product page to see exactly what is packed."
      },
      {
        "q": "How long does Valentine's Day delivery in the USA take?",
        "a": "Flowers and hampers are in transit for about 5 business days after the order leaves our team. Cakes use the delivery method you choose at checkout. We do not guarantee a specific calendar date."
      },
      {
        "q": "When should I order so my gift arrives by February 14?",
        "a": "Order several business days before February 14, and earlier is better. Carriers are very busy that week, and winter weather can add time."
      },
      {
        "q": "How much does it cost to ship Valentine's Day gifts?",
        "a": "Flower arrangements are charged $5 each when that flower rate applies. The Ultimate Chocolate Treat, Happy Candy Box and Gourmet Bliss Gift Basket include free shipping. The cart shows every charge before you pay."
      },
      {
        "q": "Can I send flowers together with a cake or a hamper?",
        "a": "Yes. Add them to the same cart. Each gift keeps its own shipping charge, and the cart adds them together before you pay."
      },
      {
        "q": "Will the recipient have to pay customs or import duty?",
        "a": "No. Gifts are packed in the United States and shipped as domestic parcels, so there is no international customs shipment for the recipient."
      }
    ],
    "links": [
      {
        "phrase": "send Valentine's Day flowers to USA",
        "href": "/flower-to-usa"
      },
      {
        "phrase": "Valentine's Day gift hamper to USA",
        "href": "/hampers-to-usa"
      },
      {
        "phrase": "Valentine's Day cake to USA",
        "href": "/cakes-to-usa"
      }
    ]
  },
  "/valentines-day/rose-day-to-usa": {
    "path": "/valentines-day/rose-day-to-usa",
    "title": "Rose Day Gifts to USA from India | Send Flowers | UsaRakhi",
    "description": "Send Rose Day gifts to the USA from India or anywhere: bouquets, flowers with chocolate and sweet add-ons. Packed in the USA and shipped as domestic parcels. Pay in USD or INR.",
    "h1": "Send Rose Day Gifts to USA",
    "paragraphs": [
      "Valentine's week begins with Rose Day on February 7, and a bouquet at the door is the sweetest way to start it. If the person you love lives in the United States, UsaRakhi lets you send Rose Day gifts to USA from India or from any other country. Choose a gift, enter the recipient's US address, and we pack it in the United States and ship it as a domestic parcel.",
      "Flowers say what words sometimes cannot, and a Rose Day surprise shows someone they were on your mind from the very first morning of the week."
    ],
    "sections": [
      {
        "heading": "Rose Day Gift Ideas to Send to the USA",
        "paragraphs": [
          "Open a bouquet before you add it to the cart, because the product page lists the flowers and whether a vase is included. Romantic choices currently listed include:"
        ],
        "items": [
          "Pink Love Bouquet, a soft, affectionate arrangement.",
          "Love in Full Bloom, a full bouquet for a grand gesture.",
          "Blush & Bloom Bouquet, in gentle blush tones.",
          "Sweet Moments Bouquet, a cheerful everyday choice.",
          "Love Bloom & Chocolate, for someone who would like flowers and chocolate together."
        ],
        "afterItems": [
          "The catalog changes through the year, so check each listing for what gets packed. When you want to send flowers to USA for Rose Day, browse the full collection and pick the arrangement that suits the person."
        ]
      },
      {
        "heading": "How Rose Day Gift Delivery in the USA Works",
        "paragraphs": [
          "Every gift is packed in the United States, so there is no international customs shipment for the recipient. Flowers and hampers are in transit for about 5 business days after the order leaves our team, and cakes use the delivery method you choose at checkout: Next Day, 2nd Day or Saturday Next Day. The cart shows the shipping amount before you pay.",
          "Most orders are prepared on the same business day or the next, and weekends are not processing days. Rose Day arrives at the start of Valentine's week, so order well ahead of February 7 to leave room for the transit time. We do not guarantee a specific calendar date, so enter the full address with the apartment or unit number and a phone number."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "Order Rose Day Gifts Online from India",
        "paragraphs": [
          "Choose a bouquet, add it to the cart, enter the recipient's street address, city, state and ZIP, and pay in USD or INR. Payment is by Razorpay, including UPI, or by USD card through Stripe. An order placed from India is still packed in the United States and delivered inside the country. Many people add something sweet, such as a chocolate hamper to USA , to the same cart."
        ],
        "items": [],
        "afterItems": []
      }
    ],
    "faqs": [
      {
        "q": "Can I send Rose Day gifts to the USA from India?",
        "a": "Yes. Place the order on UsaRakhi and enter a United States delivery address. The gift is packed in the United States and shipped inside the country."
      },
      {
        "q": "What can I send for Rose Day?",
        "a": "Bouquets and flowers with chocolate are the natural choices. Open an arrangement to see the flowers and whether a vase is included."
      },
      {
        "q": "How long does flower delivery in the USA take?",
        "a": "Flower transit is about 5 business days after the order leaves our team. Checkout shows the estimate for the address you enter."
      },
      {
        "q": "When should I order for Rose Day on February 7?",
        "a": "Order well before February 7, and earlier is better. Seasonal demand and winter weather can add time, and we do not guarantee a specific calendar date."
      },
      {
        "q": "Will my bouquet look exactly like the photo?",
        "a": "Seasonal flowers can vary in size, shape and colour when the product page says so. The title is the arrangement that gets packed."
      },
      {
        "q": "Will the recipient have to pay customs or import duty?",
        "a": "No. Gifts are packed in the United States and shipped as domestic parcels, so there is no international customs shipment for the recipient."
      }
    ],
    "links": [
      {
        "phrase": "send flowers to USA",
        "href": "/flower-to-usa"
      },
      {
        "phrase": "chocolate hamper to USA",
        "href": "/hampers-to-usa"
      }
    ]
  },
  "/valentines-day/propose-day-to-usa": {
    "path": "/valentines-day/propose-day-to-usa",
    "title": "Propose Day Gifts to USA from India | Cakes & Flowers | UsaRakhi",
    "description": "Send Propose Day gifts to the USA from India or anywhere: romantic bouquets, red velvet cake and chocolate gifts. Packed in the USA and shipped as domestic parcels. Pay in USD or INR.",
    "h1": "Send Propose Day Gifts to USA",
    "paragraphs": [
      "Propose Day falls on February 8, and it is the day for the words you have been saving. If your special someone is in the United States, a gift can arrive alongside them. With UsaRakhi, you can send Propose Day gifts to USA from India or from any other country: choose a gift, enter the recipient's US address, and we pack it in the United States and ship it as a domestic parcel.",
      "A bouquet, a cake or a box of chocolate gives your message a moment to land, and it makes the day feel as special as the question itself."
    ],
    "sections": [
      {
        "heading": "Propose Day Gift Ideas to Send to the USA",
        "paragraphs": [
          "A few gifts that suit a romantic message:"
        ],
        "items": [
          "Love in Full Bloom, a lavish bouquet for a big declaration.",
          "Pink Love Bouquet, a gentle and heartfelt arrangement.",
          "Red Velvet Chocolate Cake, a favourite for romantic occasions.",
          "Love Bloom & Chocolate, flowers and chocolate in one gift."
        ],
        "afterItems": [
          "A cake makes the moment feel like a celebration, and you can order Propose Day cakes to USA with the delivery method you prefer. Read the cake's listing for its size and ingredients before you order."
        ]
      },
      {
        "heading": "How Propose Day Gift Delivery in the USA Works",
        "paragraphs": [
          "Every gift is packed in the United States, so there is no international customs shipment for the recipient. Flowers and hampers are in transit for about 5 business days after the order leaves our team, and cakes use the delivery method you choose at checkout: Next Day, 2nd Day or Saturday Next Day. The cart shows the shipping amount before you pay.",
          "Most orders are prepared on the same business day or the next, and weekends are not processing days. Propose Day comes on February 8, so allow extra days around Valentine's week. We do not guarantee a specific calendar date, so enter the full address with the apartment or unit number and a phone number."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "Order Propose Day Gifts Online from India",
        "paragraphs": [
          "Add your gift to the cart, enter the recipient's street address, city, state and ZIP, and pay in USD or INR. Payment is by Razorpay, including UPI, or by USD card through Stripe. An order placed from India is still packed in the United States and delivered inside the country. If you want to add a bouquet to a cake, you can send flowers to USA in the same cart."
        ],
        "items": [],
        "afterItems": []
      }
    ],
    "faqs": [
      {
        "q": "Can I send Propose Day gifts to the USA from India?",
        "a": "Yes. Place the order on UsaRakhi and enter a United States delivery address. The gift is packed in the United States and shipped inside the country."
      },
      {
        "q": "What is a good Propose Day gift to send?",
        "a": "A romantic bouquet, a red velvet cake or flowers with chocolate all work well. Pick what suits the person and read the product page for details."
      },
      {
        "q": "Can I choose the delivery method for a cake?",
        "a": "Yes. Cakes are the only gift where you pick the method at checkout: Next Day, 2nd Day or Saturday Next Day."
      },
      {
        "q": "How early should I order for February 8?",
        "a": "Order several business days ahead, and earlier for flowers, which are in transit for about 5 business days. We do not guarantee a specific calendar date."
      },
      {
        "q": "Can I send a cake with flowers?",
        "a": "Yes. Add both to the same cart. Each gift keeps its own shipping charge, and the cart adds them together before you pay."
      },
      {
        "q": "Will the recipient have to pay customs or import duty?",
        "a": "No. Gifts are packed in the United States and shipped as domestic parcels, so there is no international customs shipment for the recipient."
      }
    ],
    "links": [
      {
        "phrase": "Propose Day cakes to USA",
        "href": "/cakes-to-usa"
      },
      {
        "phrase": "send flowers to USA",
        "href": "/flower-to-usa"
      }
    ]
  },
  "/valentines-day/chocolate-day-to-usa": {
    "path": "/valentines-day/chocolate-day-to-usa",
    "title": "Chocolate Day Gifts to USA from India | Send Chocolates | UsaRakhi",
    "description": "Send Chocolate Day gifts to the USA from India or anywhere: chocolate hampers, candy boxes and brownie cake. Packed in the USA and shipped as domestic parcels. Pay in USD or INR.",
    "h1": "Send Chocolate Day Gifts to USA",
    "paragraphs": [
      "Chocolate Day on February 9 is the easiest day of Valentine's week to get right, because almost everyone loves chocolate. If your loved one lives in the United States, UsaRakhi lets you send Chocolate Day gifts to USA from India or from any other country. Choose a gift, enter the recipient's US address, and we pack it in the United States and ship it as a domestic parcel.",
      "A box of chocolate is a small treat that says you remembered, and it works just as well for a partner as for a friend or a child."
    ],
    "sections": [
      {
        "heading": "Chocolate Day Gift Ideas to Send to the USA",
        "paragraphs": [
          "The chocolate gifts currently listed include:"
        ],
        "items": [
          "Happy Candy Box, for people with a sweet tooth.",
          "The Ultimate Chocolate Treat, a hamper for serious chocolate lovers.",
          "Triple Chocolate Enrobed Brownie Cake, a rich cake of brownie and chocolate.",
          "Love Bloom & Chocolate, a bouquet with chocolate for people who want both."
        ],
        "afterItems": [
          "If you would like to see everything packed in each box, open the product page, and check the listing if anyone has a food allergy. You can choose a chocolate hamper to USA from the full range. Happy Candy Box and The Ultimate Chocolate Treat include free shipping."
        ]
      },
      {
        "heading": "How Chocolate Day Gift Delivery in the USA Works",
        "paragraphs": [
          "Every gift is packed in the United States, so there is no international customs shipment for the recipient. Flowers and hampers are in transit for about 5 business days after the order leaves our team, and cakes use the delivery method you choose at checkout: Next Day, 2nd Day or Saturday Next Day. The cart shows the shipping amount before you pay.",
          "Most orders are prepared on the same business day or the next, and weekends are not processing days. Chocolate Day falls on February 9, so allow extra days around Valentine's week. We do not guarantee a specific calendar date, so enter the full address with the apartment or unit number and a phone number."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "Order Chocolate Day Gifts Online from India",
        "paragraphs": [
          "Choose a gift, add it to the cart, enter the recipient's street address, city, state and ZIP, and pay in USD or INR. Payment is by Razorpay, including UPI, or by USD card through Stripe. An order placed from India is still packed in the United States and delivered inside the country. For an extra-sweet surprise, you can add a chocolate cake to USA and choose Next Day, 2nd Day or Saturday Next Day delivery."
        ],
        "items": [],
        "afterItems": []
      }
    ],
    "faqs": [
      {
        "q": "Can I send Chocolate Day gifts to the USA from India?",
        "a": "Yes. Place the order on UsaRakhi and enter a United States delivery address. The gift is packed in the United States and shipped inside the country."
      },
      {
        "q": "Which Chocolate Day gifts include free shipping?",
        "a": "Happy Candy Box and The Ultimate Chocolate Treat include free shipping. Other gifts show their shipping charge in the cart before you pay."
      },
      {
        "q": "What is inside the chocolate hampers?",
        "a": "The product page for each hamper lists the packed items. Weights and brands are only what that listing states."
      },
      {
        "q": "How long does delivery in the USA take?",
        "a": "Hampers are in transit for about 5 business days after the order leaves our team. We do not guarantee a specific calendar date."
      },
      {
        "q": "What if the recipient has a food allergy?",
        "a": "Check the ingredients and allergen information on the product page before ordering."
      },
      {
        "q": "Will the recipient have to pay customs or import duty?",
        "a": "No. Gifts are packed in the United States and shipped as domestic parcels, so there is no international customs shipment for the recipient."
      }
    ],
    "links": [
      {
        "phrase": "chocolate hamper to USA",
        "href": "/hampers-to-usa"
      },
      {
        "phrase": "chocolate cake to USA",
        "href": "/cakes-to-usa"
      }
    ]
  },
  "/valentines-day/teddy-day-to-usa": {
    "path": "/valentines-day/teddy-day-to-usa",
    "title": "Teddy Day Gifts to USA from India | Sweet Gifts | UsaRakhi",
    "description": "Send Teddy Day gifts to the USA from India or anywhere: soft, sweet gifts like bouquets, cheesecakes and hampers. Packed in the USA and shipped as domestic parcels. Pay in USD or INR.",
    "h1": "Send Teddy Day Gifts to USA",
    "paragraphs": [
      "Teddy Day on February 10 is about warmth and comfort, the gentle side of Valentine's week. If someone you care about is in the United States, UsaRakhi lets you send Teddy Day gifts to USA from India or from any other country. Choose a gift, enter the recipient's US address, and we pack it in the United States and ship it as a domestic parcel.",
      "The best Teddy Day gifts are the ones that feel like a hug from far away: something cosy, sweet and thoughtful that you can share with them across the miles."
    ],
    "sections": [
      {
        "heading": "Teddy Day Gift Ideas to Send to the USA",
        "paragraphs": [
          "Cosy, comforting choices currently listed include:"
        ],
        "items": [
          "Sweet Moments Bouquet, a bright and friendly arrangement.",
          "Cookies and Cream Cheesecake, a creamy treat for a quiet evening.",
          "Gourmet Bliss Gift Basket, a basket for sharing, with free shipping.",
          "Happy Candy Box, a box of sweets, also with free shipping."
        ],
        "afterItems": [
          "The catalog changes through the year, so check each listing to see what is packed. A gift hamper to USA is a lovely way to send many small treats in a single parcel."
        ]
      },
      {
        "heading": "How Teddy Day Gift Delivery in the USA Works",
        "paragraphs": [
          "Every gift is packed in the United States, so there is no international customs shipment for the recipient. Flowers and hampers are in transit for about 5 business days after the order leaves our team, and cakes use the delivery method you choose at checkout: Next Day, 2nd Day or Saturday Next Day. The cart shows the shipping amount before you pay.",
          "Most orders are prepared on the same business day or the next, and weekends are not processing days. Teddy Day falls on February 10, in the middle of a busy week for carriers. We do not guarantee a specific calendar date, so enter the full address with the apartment or unit number and a phone number."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "Order Teddy Day Gifts Online from India",
        "paragraphs": [
          "Add your gift to the cart, enter the recipient's street address, city, state and ZIP, and pay in USD or INR. Payment is by Razorpay, including UPI, or by USD card through Stripe. An order placed from India is still packed in the United States and delivered inside the country. A cake to USA or a bouquet can go in the same cart as a hamper."
        ],
        "items": [],
        "afterItems": []
      }
    ],
    "faqs": [
      {
        "q": "Can I send Teddy Day gifts to the USA from India?",
        "a": "Yes. Place the order on UsaRakhi and enter a United States delivery address. The gift is packed in the United States and shipped inside the country."
      },
      {
        "q": "What can I send for Teddy Day?",
        "a": "Bouquets, cheesecakes, hampers and candy boxes are all easy to send. Open a product page to see exactly what is packed."
      },
      {
        "q": "Which gifts include free shipping?",
        "a": "Gourmet Bliss Gift Basket and Happy Candy Box include free shipping. Other gifts show their shipping charge in the cart."
      },
      {
        "q": "How long does delivery in the USA take?",
        "a": "Flowers and hampers are in transit for about 5 business days after the order leaves our team. We do not guarantee a specific calendar date."
      },
      {
        "q": "Can I send several gifts in one order?",
        "a": "Yes. Add them to the same cart. Each gift keeps its own shipping charge, and the cart adds them together before you pay."
      },
      {
        "q": "Will the recipient have to pay customs or import duty?",
        "a": "No. Gifts are packed in the United States and shipped as domestic parcels, so there is no international customs shipment for the recipient."
      }
    ],
    "links": [
      {
        "phrase": "gift hamper to USA",
        "href": "/hampers-to-usa"
      },
      {
        "phrase": "cake to USA",
        "href": "/cakes-to-usa"
      }
    ]
  },
  "/valentines-day/promise-day-to-usa": {
    "path": "/valentines-day/promise-day-to-usa",
    "title": "Promise Day Gifts to USA from India | Send Gifts Online | UsaRakhi",
    "description": "Send Promise Day gifts to the USA from India or anywhere: bouquets, cheesecake and gourmet hampers. Packed in the USA and shipped as domestic parcels. Pay in USD or INR.",
    "h1": "Send Promise Day Gifts to USA",
    "paragraphs": [
      "Promise Day on February 11 is for the commitments that matter most: to be there, to stay close and to keep trying. If the person you promised is in the United States, UsaRakhi lets you send Promise Day gifts to USA from India or from any other country. Choose a gift, enter the recipient's US address, and we pack it in the United States and ship it as a domestic parcel.",
      "A promise is easier to believe when it arrives with something real: a bouquet on the table, a cake to share or a basket to open together."
    ],
    "sections": [
      {
        "heading": "Promise Day Gift Ideas to Send to the USA",
        "paragraphs": [
          "Gifts that go well with a heartfelt promise:"
        ],
        "items": [
          "Love in Full Bloom, a generous bouquet for a serious message.",
          "Blush & Bloom Bouquet, in soft tones for a quieter moment.",
          "New York Cheesecake, a classic that suits dinners and celebrations.",
          "Gourmet Bliss Gift Basket, a basket the family can share."
        ],
        "afterItems": [
          "Read each listing to see the flowers, size and ingredients before you order. For a gift that lasts a whole weekend, you can order a gift hamper to USA and let the recipient enjoy it slowly."
        ]
      },
      {
        "heading": "How Promise Day Gift Delivery in the USA Works",
        "paragraphs": [
          "Every gift is packed in the United States, so there is no international customs shipment for the recipient. Flowers and hampers are in transit for about 5 business days after the order leaves our team, and cakes use the delivery method you choose at checkout: Next Day, 2nd Day or Saturday Next Day. The cart shows the shipping amount before you pay.",
          "Most orders are prepared on the same business day or the next, and weekends are not processing days. Promise Day falls on February 11, close to Valentine's Day itself. We do not guarantee a specific calendar date, so enter the full address with the apartment or unit number and a phone number."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "Order Promise Day Gifts Online from India",
        "paragraphs": [
          "Choose a gift, add it to the cart, enter the recipient's street address, city, state and ZIP, and pay in USD or INR. Payment is by Razorpay, including UPI, or by USD card through Stripe. An order placed from India is still packed in the United States and delivered inside the country. You can also send flowers to USA in the same order to make the promise feel complete."
        ],
        "items": [],
        "afterItems": []
      }
    ],
    "faqs": [
      {
        "q": "Can I send Promise Day gifts to the USA from India?",
        "a": "Yes. Place the order on UsaRakhi and enter a United States delivery address. The gift is packed in the United States and shipped inside the country."
      },
      {
        "q": "What is a good gift for Promise Day?",
        "a": "A bouquet, a cheesecake or a gourmet basket suit the day. Choose whichever fits the person and read the product page for details."
      },
      {
        "q": "How long does delivery in the USA take?",
        "a": "Flowers and hampers are in transit for about 5 business days after the order leaves our team. Cakes use the delivery method you choose at checkout."
      },
      {
        "q": "How early should I order for February 11?",
        "a": "Order several business days ahead, and earlier for flowers and hampers. We do not guarantee a specific calendar date."
      },
      {
        "q": "Can I send a hamper with flowers?",
        "a": "Yes. Add them to the same cart. Each gift keeps its own shipping charge, and the cart adds them together before you pay."
      },
      {
        "q": "Will the recipient have to pay customs or import duty?",
        "a": "No. Gifts are packed in the United States and shipped as domestic parcels, so there is no international customs shipment for the recipient."
      }
    ],
    "links": [
      {
        "phrase": "gift hamper to USA",
        "href": "/hampers-to-usa"
      },
      {
        "phrase": "send flowers to USA",
        "href": "/flower-to-usa"
      }
    ]
  },
  "/valentines-day/hug-day-to-usa": {
    "path": "/valentines-day/hug-day-to-usa",
    "title": "Hug Day Gifts to USA from India | Send Gifts Online | UsaRakhi",
    "description": "Send Hug Day gifts to the USA from India or anywhere: comforting cakes, bouquets and gourmet hampers. Packed in the USA and shipped as domestic parcels. Pay in USD or INR.",
    "h1": "Send Hug Day Gifts to USA",
    "paragraphs": [
      "Hug Day on February 12 is all about closeness, and distance makes it harder. If someone you love is in the United States, UsaRakhi lets you send Hug Day gifts to USA from India or from any other country. Choose a gift, enter the recipient's US address, and we pack it in the United States and ship it as a domestic parcel.",
      "You cannot send a hug in a box, but you can send something warm, comforting and generous that comes close."
    ],
    "sections": [
      {
        "heading": "Hug Day Gift Ideas to Send to the USA",
        "paragraphs": [
          "Comforting gifts currently listed include:"
        ],
        "items": [
          "Sweet Moments Bouquet, a cheerful arrangement for brightening a room.",
          "Carrot Cake, a comforting choice for family gatherings.",
          "Cookies and Cream Cheesecake, for people who love a creamy dessert.",
          "Gourmet Bliss Gift Basket, a gourmet basket for families and friends, with free shipping."
        ],
        "afterItems": [
          "Every product page lists what is packed, so check it if anyone has a food allergy. If you want something sweet and easy to share, a cake to USA is a warm choice for a Hug Day gathering."
        ]
      },
      {
        "heading": "How Hug Day Gift Delivery in the USA Works",
        "paragraphs": [
          "Every gift is packed in the United States, so there is no international customs shipment for the recipient. Flowers and hampers are in transit for about 5 business days after the order leaves our team, and cakes use the delivery method you choose at checkout: Next Day, 2nd Day or Saturday Next Day. The cart shows the shipping amount before you pay.",
          "Most orders are prepared on the same business day or the next, and weekends are not processing days. Hug Day falls on February 12, just before Valentine's Day, so order early. We do not guarantee a specific calendar date, so enter the full address with the apartment or unit number and a phone number."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "Order Hug Day Gifts Online from India",
        "paragraphs": [
          "Add your gift to the cart, enter the recipient's street address, city, state and ZIP, and pay in USD or INR. Payment is by Razorpay, including UPI, or by USD card through Stripe. An order placed from India is still packed in the United States and delivered inside the country. A bouquet to USA goes nicely with a cake or a basket in the same cart."
        ],
        "items": [],
        "afterItems": []
      }
    ],
    "faqs": [
      {
        "q": "Can I send Hug Day gifts to the USA from India?",
        "a": "Yes. Place the order on UsaRakhi and enter a United States delivery address. The gift is packed in the United States and shipped inside the country."
      },
      {
        "q": "What can I send for Hug Day?",
        "a": "Comforting cakes, bright bouquets and gourmet baskets are easy to send. Open a product page to see exactly what is packed."
      },
      {
        "q": "Does the Gourmet Bliss Gift Basket include free shipping?",
        "a": "Yes. Gourmet Bliss Gift Basket includes free shipping. Other gifts show their shipping charge in the cart."
      },
      {
        "q": "How long does delivery in the USA take?",
        "a": "Flowers and hampers are in transit for about 5 business days after the order leaves our team. We do not guarantee a specific calendar date."
      },
      {
        "q": "Can I choose the delivery method for a cake?",
        "a": "Yes. At checkout, pick Next Day, 2nd Day or Saturday Next Day for each cake."
      },
      {
        "q": "Will the recipient have to pay customs or import duty?",
        "a": "No. Gifts are packed in the United States and shipped as domestic parcels, so there is no international customs shipment for the recipient."
      }
    ],
    "links": [
      {
        "phrase": "cake to USA",
        "href": "/cakes-to-usa"
      },
      {
        "phrase": "bouquet to USA",
        "href": "/flower-to-usa"
      }
    ]
  },
  "/valentines-day/kiss-day-to-usa": {
    "path": "/valentines-day/kiss-day-to-usa",
    "title": "Kiss Day Gifts to USA from India | Send Romantic Gifts | UsaRakhi",
    "description": "Send Kiss Day gifts to the USA from India or anywhere: romantic bouquets, chocolate and red velvet cake. Packed in the USA and shipped as domestic parcels. Pay in USD or INR.",
    "h1": "Send Kiss Day Gifts to USA",
    "paragraphs": [
      "Kiss Day on February 13 is the last step before Valentine's Day, the day for tenderness. If your partner is in the United States, UsaRakhi lets you send Kiss Day gifts to USA from India or from any other country. Choose a gift, enter the recipient's US address, and we pack it in the United States and ship it as a domestic parcel.",
      "A romantic gift on Kiss Day says what you would say in person: that you are thinking of them and that you cannot wait to see them."
    ],
    "sections": [
      {
        "heading": "Kiss Day Gift Ideas to Send to the USA",
        "paragraphs": [
          "Romantic gifts currently listed include:"
        ],
        "items": [
          "Love Bloom & Chocolate, flowers and chocolate together.",
          "Pink Love Bouquet, a soft and affectionate arrangement.",
          "Red Velvet Chocolate Cake, a favourite for romantic occasions.",
          "The Ultimate Chocolate Treat, a chocolate hamper with free shipping."
        ],
        "afterItems": [
          "The catalog changes through the year, so read each listing to see what is packed. For a gift with a romantic look, you can send flowers to USA and add a sweet extra."
        ]
      },
      {
        "heading": "How Kiss Day Gift Delivery in the USA Works",
        "paragraphs": [
          "Every gift is packed in the United States, so there is no international customs shipment for the recipient. Flowers and hampers are in transit for about 5 business days after the order leaves our team, and cakes use the delivery method you choose at checkout: Next Day, 2nd Day or Saturday Next Day. The cart shows the shipping amount before you pay.",
          "Most orders are prepared on the same business day or the next, and weekends are not processing days. Kiss Day falls on February 13, the day before Valentine's Day, and carriers are at their busiest. We do not guarantee a specific calendar date, so enter the full address with the apartment or unit number and a phone number."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "Order Kiss Day Gifts Online from India",
        "paragraphs": [
          "Choose a gift, add it to the cart, enter the recipient's street address, city, state and ZIP, and pay in USD or INR. Payment is by Razorpay, including UPI, or by USD card through Stripe. An order placed from India is still packed in the United States and delivered inside the country. If you want chocolate as well, a chocolate hamper to USA fits in the same cart."
        ],
        "items": [],
        "afterItems": []
      }
    ],
    "faqs": [
      {
        "q": "Can I send Kiss Day gifts to the USA from India?",
        "a": "Yes. Place the order on UsaRakhi and enter a United States delivery address. The gift is packed in the United States and shipped inside the country."
      },
      {
        "q": "What is a good Kiss Day gift?",
        "a": "A romantic bouquet, chocolate or a red velvet cake suit the day. Pick what fits the person and read the product page for details."
      },
      {
        "q": "How long does delivery in the USA take?",
        "a": "Flowers and hampers are in transit for about 5 business days after the order leaves our team. Cakes use the delivery method you choose at checkout."
      },
      {
        "q": "Can I still order close to February 13?",
        "a": "Order as early as you can, because the days before Valentine's Day are very busy for carriers. We do not guarantee a specific calendar date."
      },
      {
        "q": "Can I send flowers together with a cake or a hamper?",
        "a": "Yes. Add them to the same cart. Each gift keeps its own shipping charge, and the cart adds them together before you pay."
      },
      {
        "q": "Will the recipient have to pay customs or import duty?",
        "a": "No. Gifts are packed in the United States and shipped as domestic parcels, so there is no international customs shipment for the recipient."
      }
    ],
    "links": [
      {
        "phrase": "send flowers to USA",
        "href": "/flower-to-usa"
      },
      {
        "phrase": "chocolate hamper to USA",
        "href": "/hampers-to-usa"
      }
    ]
  },
  "/send-gifts-to-california": {
    "path": "/send-gifts-to-california",
    "title": "Send Gifts to California from India | Flowers, Cakes & Hampers | UsaRakhi",
    "description": "Send gifts to California from India or anywhere: flowers, cakes and gourmet hampers. Packed in the USA and shipped as domestic parcels. Pay in USD or INR.",
    "h1": "Send Gifts to California",
    "paragraphs": [
      "Distance should not stop you from celebrating with the people you love in California. With UsaRakhi, you can send gifts to California from India or from any other country: pick a gift, enter the recipient's address, and we pack it in the United States and ship it as a domestic parcel.",
      "California is home to one of the largest Indian-American communities in the country, and families across the state often celebrate birthdays, festivals and anniversaries with relatives who live far away."
    ],
    "sections": [
      {
        "heading": "Gifts You Can Send to California",
        "paragraphs": [
          "Everything is chosen online, and every product page lists exactly what gets packed. For California we have three kinds of gifts:"
        ],
        "items": [
          "Flowers: bouquets for every mood, such as Love in Full Bloom, with vase details on the product page.",
          "Cakes: Red Velvet Chocolate Cake and other favourites, with Next Day, 2nd Day or Saturday Next Day delivery chosen at checkout.",
          "Hampers: gourmet baskets, chocolate boxes and festive collections, such as Gourmet Bliss Gift Basket."
        ],
        "afterItems": [
          "The catalog changes through the year, so check each listing before you order. If you are ready to choose, you can send flowers to California from the full collection and pick what suits the person best."
        ]
      },
      {
        "heading": "Popular Occasions for Gifts in California",
        "paragraphs": [
          "People in California receive our gifts for birthdays, Diwali and Rakhi celebrations, housewarmings and graduations. A gift that arrives at the door shows you remembered, even when you cannot be there in person."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "How Gift Delivery in California Works",
        "paragraphs": [
          "Every gift is packed in the United States, so there is no international customs shipment for the recipient. Flowers and hampers are in transit for about 5 business days after the order leaves our team, and cakes use the delivery method you choose at checkout. The cart shows the shipping amount before you pay.",
          "Most orders are prepared on the same business day or the next, and weekends are not processing days. We do not guarantee a specific calendar date, so enter the full street address, ZIP code, apartment or unit number and a phone number for the recipient. Around holidays, carriers are busy and weather can add time, so order several business days ahead."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "Order Gifts Online for California from India",
        "paragraphs": [
          "Choose a gift, add it to the cart, enter the recipient's address in California and pay in USD or INR. Payment is by Razorpay, including UPI, or by USD card through Stripe. An order placed from India is still packed in the United States and delivered inside the country. Want to add more? You can also order cakes to California in the same cart, and each gift keeps its own shipping charge."
        ],
        "items": [],
        "afterItems": []
      }
    ],
    "faqs": [
      {
        "q": "Can I send gifts to California from India?",
        "a": "Yes. Place the order on UsaRakhi and enter the recipient's address in California. The gift is packed in the United States and shipped inside the country."
      },
      {
        "q": "What gifts can I send to California?",
        "a": "You can send flowers, cakes and gift hampers, including seasonal gifts for Christmas and New Year. Open a product page to see exactly what is packed."
      },
      {
        "q": "How long does delivery to California take?",
        "a": "Flowers and hampers are in transit for about 5 business days after the order leaves our team. Cakes use the delivery method you choose at checkout: Next Day, 2nd Day or Saturday Next Day. We do not guarantee a specific calendar date."
      },
      {
        "q": "Can I send a gift to an apartment or an office in California?",
        "a": "Yes, enter the unit number or suite and a phone number for the recipient so the carrier can reach them. For an office, check that someone is there to receive the parcel."
      },
      {
        "q": "How can I check that my gift can be delivered to my address in California?",
        "a": "Enter the full address and ZIP code when you order, and the checkout shows the delivery options for it. If you are unsure, contact us before you place the order."
      },
      {
        "q": "Will the recipient have to pay customs or import duty?",
        "a": "No. Gifts are packed in the United States and shipped as domestic parcels, so there is no international customs shipment for the recipient."
      }
    ],
    "links": [
      {
        "phrase": "send flowers to California",
        "href": "/flower-to-usa"
      },
      {
        "phrase": "order cakes to California",
        "href": "/cakes-to-usa"
      }
    ]
  },
  "/send-gifts-to-new-york": {
    "path": "/send-gifts-to-new-york",
    "title": "Send Gifts to New York from India | Flowers, Cakes & Hampers | UsaRakhi",
    "description": "Send gifts to New York from India or anywhere: flowers, cakes and gourmet hampers. Packed in the USA and shipped as domestic parcels. Pay in USD or INR.",
    "h1": "Send Gifts to New York",
    "paragraphs": [
      "If someone you care about lives in New York, UsaRakhi makes it easy to send gifts to New York from India. Choose flowers, a cake or a hamper, enter the delivery address, and we pack the gift in the United States and ship it inside the country.",
      "From busy apartments in the city to family homes upstate, New York has many households with roots in India, and a gift from home brings a festival or a birthday closer."
    ],
    "sections": [
      {
        "heading": "Gifts You Can Send to New York",
        "paragraphs": [
          "Everything is chosen online, and every product page lists exactly what gets packed. For New York we have three kinds of gifts:"
        ],
        "items": [
          "Flowers: bouquets for every mood, such as Pink Love Bouquet, with vase details on the product page.",
          "Cakes: New York Cheesecake and other favourites, with Next Day, 2nd Day or Saturday Next Day delivery chosen at checkout.",
          "Hampers: gourmet baskets, chocolate boxes and festive collections, such as The Ultimate Chocolate Treat."
        ],
        "afterItems": [
          "The catalog changes through the year, so check each listing before you order. If you are ready to choose, you can send a gift hamper to New York from the full collection and pick what suits the person best."
        ]
      },
      {
        "heading": "Popular Occasions for Gifts in New York",
        "paragraphs": [
          "People in New York receive our gifts for birthdays, anniversaries, Rakhi and Diwali, and holiday dinners. A gift that arrives at the door shows you remembered, even when you cannot be there in person."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "How Gift Delivery in New York Works",
        "paragraphs": [
          "Every gift is packed in the United States, so there is no international customs shipment for the recipient. Flowers and hampers are in transit for about 5 business days after the order leaves our team, and cakes use the delivery method you choose at checkout. The cart shows the shipping amount before you pay.",
          "Most orders are prepared on the same business day or the next, and weekends are not processing days. We do not guarantee a specific calendar date, so enter the full street address, ZIP code, apartment or unit number and a phone number for the recipient. Around holidays, carriers are busy and weather can add time, so order several business days ahead."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "Order Gifts Online for New York from India",
        "paragraphs": [
          "Choose a gift, add it to the cart, enter the recipient's address in New York and pay in USD or INR. Payment is by Razorpay, including UPI, or by USD card through Stripe. An order placed from India is still packed in the United States and delivered inside the country. Want to add more? You can also send flowers to New York in the same cart, and each gift keeps its own shipping charge."
        ],
        "items": [],
        "afterItems": []
      }
    ],
    "faqs": [
      {
        "q": "Can I send gifts to New York from India?",
        "a": "Yes. Place the order on UsaRakhi and enter the recipient's address in New York. The gift is packed in the United States and shipped inside the country."
      },
      {
        "q": "What gifts can I send to New York?",
        "a": "You can send flowers, cakes and gift hampers, including seasonal gifts for Christmas and New Year. Open a product page to see exactly what is packed."
      },
      {
        "q": "How long does delivery to New York take?",
        "a": "Flowers and hampers are in transit for about 5 business days after the order leaves our team. Cakes use the delivery method you choose at checkout: Next Day, 2nd Day or Saturday Next Day. We do not guarantee a specific calendar date."
      },
      {
        "q": "Can I send a gift to an apartment or an office in New York?",
        "a": "Yes, enter the unit number or suite and a phone number for the recipient so the carrier can reach them. For an office, check that someone is there to receive the parcel."
      },
      {
        "q": "How can I check that my gift can be delivered to my address in New York?",
        "a": "Enter the full address and ZIP code when you order, and the checkout shows the delivery options for it. If you are unsure, contact us before you place the order."
      },
      {
        "q": "Will the recipient have to pay customs or import duty?",
        "a": "No. Gifts are packed in the United States and shipped as domestic parcels, so there is no international customs shipment for the recipient."
      }
    ],
    "links": [
      {
        "phrase": "send a gift hamper to New York",
        "href": "/hampers-to-usa"
      },
      {
        "phrase": "send flowers to New York",
        "href": "/flower-to-usa"
      }
    ]
  },
  "/send-gifts-to-texas": {
    "path": "/send-gifts-to-texas",
    "title": "Send Gifts to Texas from India | Flowers, Cakes & Hampers | UsaRakhi",
    "description": "Send gifts to Texas from India or anywhere: flowers, cakes and gourmet hampers. Packed in the USA and shipped as domestic parcels. Pay in USD or INR.",
    "h1": "Send Gifts to Texas",
    "paragraphs": [
      "Looking for a way to surprise a loved one in Texas from far away? UsaRakhi lets you send gifts to Texas from India or anywhere else. The gift is packed in the United States and shipped as a domestic parcel, so nothing has to clear international customs.",
      "Texas has growing communities around Houston, Dallas and Austin, and many students and professionals who live far from their families in India."
    ],
    "sections": [
      {
        "heading": "Gifts You Can Send to Texas",
        "paragraphs": [
          "Everything is chosen online, and every product page lists exactly what gets packed. For Texas we have three kinds of gifts:"
        ],
        "items": [
          "Flowers: bouquets for every mood, such as Sweet Moments Bouquet, with vase details on the product page.",
          "Cakes: Carrot Cake and other favourites, with Next Day, 2nd Day or Saturday Next Day delivery chosen at checkout.",
          "Hampers: gourmet baskets, chocolate boxes and festive collections, such as Happy Candy Box."
        ],
        "afterItems": [
          "The catalog changes through the year, so check each listing before you order. If you are ready to choose, you can send a cake to Texas from the full collection and pick what suits the person best."
        ]
      },
      {
        "heading": "Popular Occasions for Gifts in Texas",
        "paragraphs": [
          "People in Texas receive our gifts for birthdays, graduations, new-job celebrations and family festivals. A gift that arrives at the door shows you remembered, even when you cannot be there in person."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "How Gift Delivery in Texas Works",
        "paragraphs": [
          "Every gift is packed in the United States, so there is no international customs shipment for the recipient. Flowers and hampers are in transit for about 5 business days after the order leaves our team, and cakes use the delivery method you choose at checkout. The cart shows the shipping amount before you pay.",
          "Most orders are prepared on the same business day or the next, and weekends are not processing days. We do not guarantee a specific calendar date, so enter the full street address, ZIP code, apartment or unit number and a phone number for the recipient. Around holidays, carriers are busy and weather can add time, so order several business days ahead."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "Order Gifts Online for Texas from India",
        "paragraphs": [
          "Choose a gift, add it to the cart, enter the recipient's address in Texas and pay in USD or INR. Payment is by Razorpay, including UPI, or by USD card through Stripe. An order placed from India is still packed in the United States and delivered inside the country. Want to add more? You can also send a gift hamper to Texas in the same cart, and each gift keeps its own shipping charge."
        ],
        "items": [],
        "afterItems": []
      }
    ],
    "faqs": [
      {
        "q": "Can I send gifts to Texas from India?",
        "a": "Yes. Place the order on UsaRakhi and enter the recipient's address in Texas. The gift is packed in the United States and shipped inside the country."
      },
      {
        "q": "What gifts can I send to Texas?",
        "a": "You can send flowers, cakes and gift hampers, including seasonal gifts for Christmas and New Year. Open a product page to see exactly what is packed."
      },
      {
        "q": "How long does delivery to Texas take?",
        "a": "Flowers and hampers are in transit for about 5 business days after the order leaves our team. Cakes use the delivery method you choose at checkout: Next Day, 2nd Day or Saturday Next Day. We do not guarantee a specific calendar date."
      },
      {
        "q": "Can I send a gift to an apartment or an office in Texas?",
        "a": "Yes, enter the unit number or suite and a phone number for the recipient so the carrier can reach them. For an office, check that someone is there to receive the parcel."
      },
      {
        "q": "How can I check that my gift can be delivered to my address in Texas?",
        "a": "Enter the full address and ZIP code when you order, and the checkout shows the delivery options for it. If you are unsure, contact us before you place the order."
      },
      {
        "q": "Will the recipient have to pay customs or import duty?",
        "a": "No. Gifts are packed in the United States and shipped as domestic parcels, so there is no international customs shipment for the recipient."
      }
    ],
    "links": [
      {
        "phrase": "send a cake to Texas",
        "href": "/cakes-to-usa"
      },
      {
        "phrase": "send a gift hamper to Texas",
        "href": "/hampers-to-usa"
      }
    ]
  },
  "/send-gifts-to-florida": {
    "path": "/send-gifts-to-florida",
    "title": "Send Gifts to Florida from India | Flowers, Cakes & Hampers | UsaRakhi",
    "description": "Send gifts to Florida from India or anywhere: flowers, cakes and gourmet hampers. Packed in the USA and shipped as domestic parcels. Pay in USD or INR.",
    "h1": "Send Gifts to Florida",
    "paragraphs": [
      "Distance should not stop you from celebrating with the people you love in Florida. With UsaRakhi, you can send gifts to Florida from India or from any other country: pick a gift, enter the recipient's address, and we pack it in the United States and ship it as a domestic parcel.",
      "Florida homes range from busy cities to quiet communities where parents and grandparents live far from the rest of the family, so a thoughtful gift can mean a lot."
    ],
    "sections": [
      {
        "heading": "Gifts You Can Send to Florida",
        "paragraphs": [
          "Everything is chosen online, and every product page lists exactly what gets packed. For Florida we have three kinds of gifts:"
        ],
        "items": [
          "Flowers: bouquets for every mood, such as Golden Sunset Blooms, with vase details on the product page.",
          "Cakes: Cookies and Cream Cheesecake and other favourites, with Next Day, 2nd Day or Saturday Next Day delivery chosen at checkout.",
          "Hampers: gourmet baskets, chocolate boxes and festive collections, such as Gourmet Bliss Gift Basket."
        ],
        "afterItems": [
          "The catalog changes through the year, so check each listing before you order. If you are ready to choose, you can send flowers to Florida from the full collection and pick what suits the person best."
        ]
      },
      {
        "heading": "Popular Occasions for Gifts in Florida",
        "paragraphs": [
          "People in Florida receive our gifts for anniversaries, birthdays, get-well wishes and family reunions. A gift that arrives at the door shows you remembered, even when you cannot be there in person."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "How Gift Delivery in Florida Works",
        "paragraphs": [
          "Every gift is packed in the United States, so there is no international customs shipment for the recipient. Flowers and hampers are in transit for about 5 business days after the order leaves our team, and cakes use the delivery method you choose at checkout. The cart shows the shipping amount before you pay.",
          "Most orders are prepared on the same business day or the next, and weekends are not processing days. We do not guarantee a specific calendar date, so enter the full street address, ZIP code, apartment or unit number and a phone number for the recipient. Around holidays, carriers are busy and weather can add time, so order several business days ahead."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "Order Gifts Online for Florida from India",
        "paragraphs": [
          "Choose a gift, add it to the cart, enter the recipient's address in Florida and pay in USD or INR. Payment is by Razorpay, including UPI, or by USD card through Stripe. An order placed from India is still packed in the United States and delivered inside the country. Want to add more? You can also order cakes to Florida in the same cart, and each gift keeps its own shipping charge."
        ],
        "items": [],
        "afterItems": []
      }
    ],
    "faqs": [
      {
        "q": "Can I send gifts to Florida from India?",
        "a": "Yes. Place the order on UsaRakhi and enter the recipient's address in Florida. The gift is packed in the United States and shipped inside the country."
      },
      {
        "q": "What gifts can I send to Florida?",
        "a": "You can send flowers, cakes and gift hampers, including seasonal gifts for Christmas and New Year. Open a product page to see exactly what is packed."
      },
      {
        "q": "How long does delivery to Florida take?",
        "a": "Flowers and hampers are in transit for about 5 business days after the order leaves our team. Cakes use the delivery method you choose at checkout: Next Day, 2nd Day or Saturday Next Day. We do not guarantee a specific calendar date."
      },
      {
        "q": "Can I send a gift to an apartment or an office in Florida?",
        "a": "Yes, enter the unit number or suite and a phone number for the recipient so the carrier can reach them. For an office, check that someone is there to receive the parcel."
      },
      {
        "q": "How can I check that my gift can be delivered to my address in Florida?",
        "a": "Enter the full address and ZIP code when you order, and the checkout shows the delivery options for it. If you are unsure, contact us before you place the order."
      },
      {
        "q": "Will the recipient have to pay customs or import duty?",
        "a": "No. Gifts are packed in the United States and shipped as domestic parcels, so there is no international customs shipment for the recipient."
      }
    ],
    "links": [
      {
        "phrase": "send flowers to Florida",
        "href": "/flower-to-usa"
      },
      {
        "phrase": "order cakes to Florida",
        "href": "/cakes-to-usa"
      }
    ]
  },
  "/send-gifts-to-new-jersey": {
    "path": "/send-gifts-to-new-jersey",
    "title": "Send Gifts to New Jersey from India | Flowers, Cakes & Hampers | UsaRakhi",
    "description": "Send gifts to New Jersey from India or anywhere: flowers, cakes and gourmet hampers. Packed in the USA and shipped as domestic parcels. Pay in USD or INR.",
    "h1": "Send Gifts to New Jersey",
    "paragraphs": [
      "If someone you care about lives in New Jersey, UsaRakhi makes it easy to send gifts to New Jersey from India. Choose flowers, a cake or a hamper, enter the delivery address, and we pack the gift in the United States and ship it inside the country.",
      "New Jersey is home to one of the largest Indian communities in the United States, with festivals and family celebrations that are lively all year round."
    ],
    "sections": [
      {
        "heading": "Gifts You Can Send to New Jersey",
        "paragraphs": [
          "Everything is chosen online, and every product page lists exactly what gets packed. For New Jersey we have three kinds of gifts:"
        ],
        "items": [
          "Flowers: bouquets for every mood, such as Love in Full Bloom, with vase details on the product page.",
          "Cakes: Red Velvet Chocolate Cake and other favourites, with Next Day, 2nd Day or Saturday Next Day delivery chosen at checkout.",
          "Hampers: gourmet baskets, chocolate boxes and festive collections, such as Festive Flavors Collection."
        ],
        "afterItems": [
          "The catalog changes through the year, so check each listing before you order. If you are ready to choose, you can send a gift hamper to New Jersey from the full collection and pick what suits the person best."
        ]
      },
      {
        "heading": "Popular Occasions for Gifts in New Jersey",
        "paragraphs": [
          "People in New Jersey receive our gifts for Diwali, Rakhi, weddings and anniversaries, and birthdays. A gift that arrives at the door shows you remembered, even when you cannot be there in person."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "How Gift Delivery in New Jersey Works",
        "paragraphs": [
          "Every gift is packed in the United States, so there is no international customs shipment for the recipient. Flowers and hampers are in transit for about 5 business days after the order leaves our team, and cakes use the delivery method you choose at checkout. The cart shows the shipping amount before you pay.",
          "Most orders are prepared on the same business day or the next, and weekends are not processing days. We do not guarantee a specific calendar date, so enter the full street address, ZIP code, apartment or unit number and a phone number for the recipient. Around holidays, carriers are busy and weather can add time, so order several business days ahead."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "Order Gifts Online for New Jersey from India",
        "paragraphs": [
          "Choose a gift, add it to the cart, enter the recipient's address in New Jersey and pay in USD or INR. Payment is by Razorpay, including UPI, or by USD card through Stripe. An order placed from India is still packed in the United States and delivered inside the country. Want to add more? You can also send flowers to New Jersey in the same cart, and each gift keeps its own shipping charge."
        ],
        "items": [],
        "afterItems": []
      }
    ],
    "faqs": [
      {
        "q": "Can I send gifts to New Jersey from India?",
        "a": "Yes. Place the order on UsaRakhi and enter the recipient's address in New Jersey. The gift is packed in the United States and shipped inside the country."
      },
      {
        "q": "What gifts can I send to New Jersey?",
        "a": "You can send flowers, cakes and gift hampers, including seasonal gifts for Christmas and New Year. Open a product page to see exactly what is packed."
      },
      {
        "q": "How long does delivery to New Jersey take?",
        "a": "Flowers and hampers are in transit for about 5 business days after the order leaves our team. Cakes use the delivery method you choose at checkout: Next Day, 2nd Day or Saturday Next Day. We do not guarantee a specific calendar date."
      },
      {
        "q": "Can I send a gift to an apartment or an office in New Jersey?",
        "a": "Yes, enter the unit number or suite and a phone number for the recipient so the carrier can reach them. For an office, check that someone is there to receive the parcel."
      },
      {
        "q": "How can I check that my gift can be delivered to my address in New Jersey?",
        "a": "Enter the full address and ZIP code when you order, and the checkout shows the delivery options for it. If you are unsure, contact us before you place the order."
      },
      {
        "q": "Will the recipient have to pay customs or import duty?",
        "a": "No. Gifts are packed in the United States and shipped as domestic parcels, so there is no international customs shipment for the recipient."
      }
    ],
    "links": [
      {
        "phrase": "send a gift hamper to New Jersey",
        "href": "/hampers-to-usa"
      },
      {
        "phrase": "send flowers to New Jersey",
        "href": "/flower-to-usa"
      }
    ]
  },
  "/send-gifts-to-los-angeles": {
    "path": "/send-gifts-to-los-angeles",
    "title": "Send Gifts to Los Angeles from India | Flowers, Cakes & Hampers | UsaRakhi",
    "description": "Send gifts to Los Angeles from India or anywhere: flowers, cakes and gourmet hampers. Packed in the USA and shipped as domestic parcels. Pay in USD or INR.",
    "h1": "Send Gifts to Los Angeles",
    "paragraphs": [
      "Looking for a way to surprise a loved one in Los Angeles from far away? UsaRakhi lets you send gifts to Los Angeles from India or anywhere else. The gift is packed in the United States and shipped as a domestic parcel, so nothing has to clear international customs.",
      "Los Angeles is spread across many neighbourhoods and suburbs, so it helps to enter the full address with the ZIP code and unit number when you order."
    ],
    "sections": [
      {
        "heading": "Gifts You Can Send to Los Angeles",
        "paragraphs": [
          "Everything is chosen online, and every product page lists exactly what gets packed. For Los Angeles we have three kinds of gifts:"
        ],
        "items": [
          "Flowers: bouquets for every mood, such as Color Splash Bouquet, with vase details on the product page.",
          "Cakes: Triple Chocolate Enrobed Brownie Cake and other favourites, with Next Day, 2nd Day or Saturday Next Day delivery chosen at checkout.",
          "Hampers: gourmet baskets, chocolate boxes and festive collections, such as Happy Candy Box."
        ],
        "afterItems": [
          "The catalog changes through the year, so check each listing before you order. If you are ready to choose, you can send a cake to Los Angeles from the full collection and pick what suits the person best."
        ]
      },
      {
        "heading": "Popular Occasions for Gifts in Los Angeles",
        "paragraphs": [
          "People in Los Angeles receive our gifts for birthdays, anniversaries, new-home parties and celebrations with friends. A gift that arrives at the door shows you remembered, even when you cannot be there in person."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "How Gift Delivery in Los Angeles Works",
        "paragraphs": [
          "Every gift is packed in the United States, so there is no international customs shipment for the recipient. Flowers and hampers are in transit for about 5 business days after the order leaves our team, and cakes use the delivery method you choose at checkout. The cart shows the shipping amount before you pay.",
          "Most orders are prepared on the same business day or the next, and weekends are not processing days. We do not guarantee a specific calendar date, so enter the full street address, ZIP code, apartment or unit number and a phone number for the recipient. Around holidays, carriers are busy and weather can add time, so order several business days ahead."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "Order Gifts Online for Los Angeles from India",
        "paragraphs": [
          "Choose a gift, add it to the cart, enter the recipient's address in Los Angeles and pay in USD or INR. Payment is by Razorpay, including UPI, or by USD card through Stripe. An order placed from India is still packed in the United States and delivered inside the country. Want to add more? You can also send a gift hamper to Los Angeles in the same cart, and each gift keeps its own shipping charge."
        ],
        "items": [],
        "afterItems": []
      }
    ],
    "faqs": [
      {
        "q": "Can I send gifts to Los Angeles from India?",
        "a": "Yes. Place the order on UsaRakhi and enter the recipient's address in Los Angeles. The gift is packed in the United States and shipped inside the country."
      },
      {
        "q": "What gifts can I send to Los Angeles?",
        "a": "You can send flowers, cakes and gift hampers, including seasonal gifts for Christmas and New Year. Open a product page to see exactly what is packed."
      },
      {
        "q": "How long does delivery to Los Angeles take?",
        "a": "Flowers and hampers are in transit for about 5 business days after the order leaves our team. Cakes use the delivery method you choose at checkout: Next Day, 2nd Day or Saturday Next Day. We do not guarantee a specific calendar date."
      },
      {
        "q": "Can I send a gift to an apartment or an office in Los Angeles?",
        "a": "Yes, enter the unit number or suite and a phone number for the recipient so the carrier can reach them. For an office, check that someone is there to receive the parcel."
      },
      {
        "q": "How can I check that my gift can be delivered to my address in Los Angeles?",
        "a": "Enter the full address and ZIP code when you order, and the checkout shows the delivery options for it. If you are unsure, contact us before you place the order."
      },
      {
        "q": "Will the recipient have to pay customs or import duty?",
        "a": "No. Gifts are packed in the United States and shipped as domestic parcels, so there is no international customs shipment for the recipient."
      }
    ],
    "links": [
      {
        "phrase": "send a cake to Los Angeles",
        "href": "/cakes-to-usa"
      },
      {
        "phrase": "send a gift hamper to Los Angeles",
        "href": "/hampers-to-usa"
      }
    ]
  },
  "/send-gifts-to-san-francisco": {
    "path": "/send-gifts-to-san-francisco",
    "title": "Send Gifts to San Francisco from India | Flowers, Cakes & Hampers | UsaRakhi",
    "description": "Send gifts to San Francisco from India or anywhere: flowers, cakes and gourmet hampers. Packed in the USA and shipped as domestic parcels. Pay in USD or INR.",
    "h1": "Send Gifts to San Francisco",
    "paragraphs": [
      "Distance should not stop you from celebrating with the people you love in San Francisco. With UsaRakhi, you can send gifts to San Francisco from India or from any other country: pick a gift, enter the recipient's address, and we pack it in the United States and ship it as a domestic parcel.",
      "Many students and professionals in the Bay Area live far from home, and a bouquet or a box of sweets can make a small apartment feel like a celebration."
    ],
    "sections": [
      {
        "heading": "Gifts You Can Send to San Francisco",
        "paragraphs": [
          "Everything is chosen online, and every product page lists exactly what gets packed. For San Francisco we have three kinds of gifts:"
        ],
        "items": [
          "Flowers: bouquets for every mood, such as Blush & Bloom Bouquet, with vase details on the product page.",
          "Cakes: Tiramisu Classico Cake and other favourites, with Next Day, 2nd Day or Saturday Next Day delivery chosen at checkout.",
          "Hampers: gourmet baskets, chocolate boxes and festive collections, such as The Ultimate Chocolate Treat."
        ],
        "afterItems": [
          "The catalog changes through the year, so check each listing before you order. If you are ready to choose, you can send flowers to San Francisco from the full collection and pick what suits the person best."
        ]
      },
      {
        "heading": "Popular Occasions for Gifts in San Francisco",
        "paragraphs": [
          "People in San Francisco receive our gifts for birthdays, work anniversaries, Diwali and farewell parties. A gift that arrives at the door shows you remembered, even when you cannot be there in person."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "How Gift Delivery in San Francisco Works",
        "paragraphs": [
          "Every gift is packed in the United States, so there is no international customs shipment for the recipient. Flowers and hampers are in transit for about 5 business days after the order leaves our team, and cakes use the delivery method you choose at checkout. The cart shows the shipping amount before you pay.",
          "Most orders are prepared on the same business day or the next, and weekends are not processing days. We do not guarantee a specific calendar date, so enter the full street address, ZIP code, apartment or unit number and a phone number for the recipient. Around holidays, carriers are busy and weather can add time, so order several business days ahead."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "Order Gifts Online for San Francisco from India",
        "paragraphs": [
          "Choose a gift, add it to the cart, enter the recipient's address in San Francisco and pay in USD or INR. Payment is by Razorpay, including UPI, or by USD card through Stripe. An order placed from India is still packed in the United States and delivered inside the country. Want to add more? You can also order cakes to San Francisco in the same cart, and each gift keeps its own shipping charge."
        ],
        "items": [],
        "afterItems": []
      }
    ],
    "faqs": [
      {
        "q": "Can I send gifts to San Francisco from India?",
        "a": "Yes. Place the order on UsaRakhi and enter the recipient's address in San Francisco. The gift is packed in the United States and shipped inside the country."
      },
      {
        "q": "What gifts can I send to San Francisco?",
        "a": "You can send flowers, cakes and gift hampers, including seasonal gifts for Christmas and New Year. Open a product page to see exactly what is packed."
      },
      {
        "q": "How long does delivery to San Francisco take?",
        "a": "Flowers and hampers are in transit for about 5 business days after the order leaves our team. Cakes use the delivery method you choose at checkout: Next Day, 2nd Day or Saturday Next Day. We do not guarantee a specific calendar date."
      },
      {
        "q": "Can I send a gift to an apartment or an office in San Francisco?",
        "a": "Yes, enter the unit number or suite and a phone number for the recipient so the carrier can reach them. For an office, check that someone is there to receive the parcel."
      },
      {
        "q": "How can I check that my gift can be delivered to my address in San Francisco?",
        "a": "Enter the full address and ZIP code when you order, and the checkout shows the delivery options for it. If you are unsure, contact us before you place the order."
      },
      {
        "q": "Will the recipient have to pay customs or import duty?",
        "a": "No. Gifts are packed in the United States and shipped as domestic parcels, so there is no international customs shipment for the recipient."
      }
    ],
    "links": [
      {
        "phrase": "send flowers to San Francisco",
        "href": "/flower-to-usa"
      },
      {
        "phrase": "order cakes to San Francisco",
        "href": "/cakes-to-usa"
      }
    ]
  },
  "/send-gifts-to-chicago": {
    "path": "/send-gifts-to-chicago",
    "title": "Send Gifts to Chicago from India | Flowers, Cakes & Hampers | UsaRakhi",
    "description": "Send gifts to Chicago from India or anywhere: flowers, cakes and gourmet hampers. Packed in the USA and shipped as domestic parcels. Pay in USD or INR.",
    "h1": "Send Gifts to Chicago",
    "paragraphs": [
      "If someone you care about lives in Chicago, UsaRakhi makes it easy to send gifts to Chicago from India. Choose flowers, a cake or a hamper, enter the delivery address, and we pack the gift in the United States and ship it inside the country.",
      "Chicago winters are long, and a bouquet or a cake at the door is especially welcome when the weather keeps everyone indoors."
    ],
    "sections": [
      {
        "heading": "Gifts You Can Send to Chicago",
        "paragraphs": [
          "Everything is chosen online, and every product page lists exactly what gets packed. For Chicago we have three kinds of gifts:"
        ],
        "items": [
          "Flowers: bouquets for every mood, such as Sweet Moments Bouquet, with vase details on the product page.",
          "Cakes: Carrot Cake and other favourites, with Next Day, 2nd Day or Saturday Next Day delivery chosen at checkout.",
          "Hampers: gourmet baskets, chocolate boxes and festive collections, such as Festive Flavors & Gold."
        ],
        "afterItems": [
          "The catalog changes through the year, so check each listing before you order. If you are ready to choose, you can send a gift hamper to Chicago from the full collection and pick what suits the person best."
        ]
      },
      {
        "heading": "Popular Occasions for Gifts in Chicago",
        "paragraphs": [
          "People in Chicago receive our gifts for birthdays, anniversaries, holiday gatherings and get-togethers at home. A gift that arrives at the door shows you remembered, even when you cannot be there in person."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "How Gift Delivery in Chicago Works",
        "paragraphs": [
          "Every gift is packed in the United States, so there is no international customs shipment for the recipient. Flowers and hampers are in transit for about 5 business days after the order leaves our team, and cakes use the delivery method you choose at checkout. The cart shows the shipping amount before you pay.",
          "Most orders are prepared on the same business day or the next, and weekends are not processing days. We do not guarantee a specific calendar date, so enter the full street address, ZIP code, apartment or unit number and a phone number for the recipient. Around holidays, carriers are busy and weather can add time, so order several business days ahead."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "Order Gifts Online for Chicago from India",
        "paragraphs": [
          "Choose a gift, add it to the cart, enter the recipient's address in Chicago and pay in USD or INR. Payment is by Razorpay, including UPI, or by USD card through Stripe. An order placed from India is still packed in the United States and delivered inside the country. Want to add more? You can also send flowers to Chicago in the same cart, and each gift keeps its own shipping charge."
        ],
        "items": [],
        "afterItems": []
      }
    ],
    "faqs": [
      {
        "q": "Can I send gifts to Chicago from India?",
        "a": "Yes. Place the order on UsaRakhi and enter the recipient's address in Chicago. The gift is packed in the United States and shipped inside the country."
      },
      {
        "q": "What gifts can I send to Chicago?",
        "a": "You can send flowers, cakes and gift hampers, including seasonal gifts for Christmas and New Year. Open a product page to see exactly what is packed."
      },
      {
        "q": "How long does delivery to Chicago take?",
        "a": "Flowers and hampers are in transit for about 5 business days after the order leaves our team. Cakes use the delivery method you choose at checkout: Next Day, 2nd Day or Saturday Next Day. We do not guarantee a specific calendar date."
      },
      {
        "q": "Can I send a gift to an apartment or an office in Chicago?",
        "a": "Yes, enter the unit number or suite and a phone number for the recipient so the carrier can reach them. For an office, check that someone is there to receive the parcel."
      },
      {
        "q": "How can I check that my gift can be delivered to my address in Chicago?",
        "a": "Enter the full address and ZIP code when you order, and the checkout shows the delivery options for it. If you are unsure, contact us before you place the order."
      },
      {
        "q": "Will the recipient have to pay customs or import duty?",
        "a": "No. Gifts are packed in the United States and shipped as domestic parcels, so there is no international customs shipment for the recipient."
      }
    ],
    "links": [
      {
        "phrase": "send a gift hamper to Chicago",
        "href": "/hampers-to-usa"
      },
      {
        "phrase": "send flowers to Chicago",
        "href": "/flower-to-usa"
      }
    ]
  },
  "/send-gifts-to-houston": {
    "path": "/send-gifts-to-houston",
    "title": "Send Gifts to Houston from India | Flowers, Cakes & Hampers | UsaRakhi",
    "description": "Send gifts to Houston from India or anywhere: flowers, cakes and gourmet hampers. Packed in the USA and shipped as domestic parcels. Pay in USD or INR.",
    "h1": "Send Gifts to Houston",
    "paragraphs": [
      "Looking for a way to surprise a loved one in Houston from far away? UsaRakhi lets you send gifts to Houston from India or anywhere else. The gift is packed in the United States and shipped as a domestic parcel, so nothing has to clear international customs.",
      "Houston has a large community of professionals and students from India, and families here often plan festivals and celebrations around gifts from relatives abroad."
    ],
    "sections": [
      {
        "heading": "Gifts You Can Send to Houston",
        "paragraphs": [
          "Everything is chosen online, and every product page lists exactly what gets packed. For Houston we have three kinds of gifts:"
        ],
        "items": [
          "Flowers: bouquets for every mood, such as Pink Love Bouquet, with vase details on the product page.",
          "Cakes: New York Cheesecake and other favourites, with Next Day, 2nd Day or Saturday Next Day delivery chosen at checkout.",
          "Hampers: gourmet baskets, chocolate boxes and festive collections, such as Gourmet Bliss Gift Basket."
        ],
        "afterItems": [
          "The catalog changes through the year, so check each listing before you order. If you are ready to choose, you can send a cake to Houston from the full collection and pick what suits the person best."
        ]
      },
      {
        "heading": "Popular Occasions for Gifts in Houston",
        "paragraphs": [
          "People in Houston receive our gifts for birthdays, Diwali, anniversaries and housewarmings. A gift that arrives at the door shows you remembered, even when you cannot be there in person."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "How Gift Delivery in Houston Works",
        "paragraphs": [
          "Every gift is packed in the United States, so there is no international customs shipment for the recipient. Flowers and hampers are in transit for about 5 business days after the order leaves our team, and cakes use the delivery method you choose at checkout. The cart shows the shipping amount before you pay.",
          "Most orders are prepared on the same business day or the next, and weekends are not processing days. We do not guarantee a specific calendar date, so enter the full street address, ZIP code, apartment or unit number and a phone number for the recipient. Around holidays, carriers are busy and weather can add time, so order several business days ahead."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "Order Gifts Online for Houston from India",
        "paragraphs": [
          "Choose a gift, add it to the cart, enter the recipient's address in Houston and pay in USD or INR. Payment is by Razorpay, including UPI, or by USD card through Stripe. An order placed from India is still packed in the United States and delivered inside the country. Want to add more? You can also send a gift hamper to Houston in the same cart, and each gift keeps its own shipping charge."
        ],
        "items": [],
        "afterItems": []
      }
    ],
    "faqs": [
      {
        "q": "Can I send gifts to Houston from India?",
        "a": "Yes. Place the order on UsaRakhi and enter the recipient's address in Houston. The gift is packed in the United States and shipped inside the country."
      },
      {
        "q": "What gifts can I send to Houston?",
        "a": "You can send flowers, cakes and gift hampers, including seasonal gifts for Christmas and New Year. Open a product page to see exactly what is packed."
      },
      {
        "q": "How long does delivery to Houston take?",
        "a": "Flowers and hampers are in transit for about 5 business days after the order leaves our team. Cakes use the delivery method you choose at checkout: Next Day, 2nd Day or Saturday Next Day. We do not guarantee a specific calendar date."
      },
      {
        "q": "Can I send a gift to an apartment or an office in Houston?",
        "a": "Yes, enter the unit number or suite and a phone number for the recipient so the carrier can reach them. For an office, check that someone is there to receive the parcel."
      },
      {
        "q": "How can I check that my gift can be delivered to my address in Houston?",
        "a": "Enter the full address and ZIP code when you order, and the checkout shows the delivery options for it. If you are unsure, contact us before you place the order."
      },
      {
        "q": "Will the recipient have to pay customs or import duty?",
        "a": "No. Gifts are packed in the United States and shipped as domestic parcels, so there is no international customs shipment for the recipient."
      }
    ],
    "links": [
      {
        "phrase": "send a cake to Houston",
        "href": "/cakes-to-usa"
      },
      {
        "phrase": "send a gift hamper to Houston",
        "href": "/hampers-to-usa"
      }
    ]
  },
  "/send-gifts-to-dallas": {
    "path": "/send-gifts-to-dallas",
    "title": "Send Gifts to Dallas from India | Flowers, Cakes & Hampers | UsaRakhi",
    "description": "Send gifts to Dallas from India or anywhere: flowers, cakes and gourmet hampers. Packed in the USA and shipped as domestic parcels. Pay in USD or INR.",
    "h1": "Send Gifts to Dallas",
    "paragraphs": [
      "Distance should not stop you from celebrating with the people you love in Dallas. With UsaRakhi, you can send gifts to Dallas from India or from any other country: pick a gift, enter the recipient's address, and we pack it in the United States and ship it as a domestic parcel.",
      "Dallas and the surrounding suburbs are home to many families with roots in India, and a gift from far away helps everyone feel connected."
    ],
    "sections": [
      {
        "heading": "Gifts You Can Send to Dallas",
        "paragraphs": [
          "Everything is chosen online, and every product page lists exactly what gets packed. For Dallas we have three kinds of gifts:"
        ],
        "items": [
          "Flowers: bouquets for every mood, such as Color Splash Bouquet, with vase details on the product page.",
          "Cakes: Red Velvet Chocolate Cake and other favourites, with Next Day, 2nd Day or Saturday Next Day delivery chosen at checkout.",
          "Hampers: gourmet baskets, chocolate boxes and festive collections, such as Happy Candy Box."
        ],
        "afterItems": [
          "The catalog changes through the year, so check each listing before you order. If you are ready to choose, you can send flowers to Dallas from the full collection and pick what suits the person best."
        ]
      },
      {
        "heading": "Popular Occasions for Gifts in Dallas",
        "paragraphs": [
          "People in Dallas receive our gifts for birthdays, weddings, festivals and new-baby celebrations. A gift that arrives at the door shows you remembered, even when you cannot be there in person."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "How Gift Delivery in Dallas Works",
        "paragraphs": [
          "Every gift is packed in the United States, so there is no international customs shipment for the recipient. Flowers and hampers are in transit for about 5 business days after the order leaves our team, and cakes use the delivery method you choose at checkout. The cart shows the shipping amount before you pay.",
          "Most orders are prepared on the same business day or the next, and weekends are not processing days. We do not guarantee a specific calendar date, so enter the full street address, ZIP code, apartment or unit number and a phone number for the recipient. Around holidays, carriers are busy and weather can add time, so order several business days ahead."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "Order Gifts Online for Dallas from India",
        "paragraphs": [
          "Choose a gift, add it to the cart, enter the recipient's address in Dallas and pay in USD or INR. Payment is by Razorpay, including UPI, or by USD card through Stripe. An order placed from India is still packed in the United States and delivered inside the country. Want to add more? You can also order cakes to Dallas in the same cart, and each gift keeps its own shipping charge."
        ],
        "items": [],
        "afterItems": []
      }
    ],
    "faqs": [
      {
        "q": "Can I send gifts to Dallas from India?",
        "a": "Yes. Place the order on UsaRakhi and enter the recipient's address in Dallas. The gift is packed in the United States and shipped inside the country."
      },
      {
        "q": "What gifts can I send to Dallas?",
        "a": "You can send flowers, cakes and gift hampers, including seasonal gifts for Christmas and New Year. Open a product page to see exactly what is packed."
      },
      {
        "q": "How long does delivery to Dallas take?",
        "a": "Flowers and hampers are in transit for about 5 business days after the order leaves our team. Cakes use the delivery method you choose at checkout: Next Day, 2nd Day or Saturday Next Day. We do not guarantee a specific calendar date."
      },
      {
        "q": "Can I send a gift to an apartment or an office in Dallas?",
        "a": "Yes, enter the unit number or suite and a phone number for the recipient so the carrier can reach them. For an office, check that someone is there to receive the parcel."
      },
      {
        "q": "How can I check that my gift can be delivered to my address in Dallas?",
        "a": "Enter the full address and ZIP code when you order, and the checkout shows the delivery options for it. If you are unsure, contact us before you place the order."
      },
      {
        "q": "Will the recipient have to pay customs or import duty?",
        "a": "No. Gifts are packed in the United States and shipped as domestic parcels, so there is no international customs shipment for the recipient."
      }
    ],
    "links": [
      {
        "phrase": "send flowers to Dallas",
        "href": "/flower-to-usa"
      },
      {
        "phrase": "order cakes to Dallas",
        "href": "/cakes-to-usa"
      }
    ]
  },
  "/send-gifts-to-austin": {
    "path": "/send-gifts-to-austin",
    "title": "Send Gifts to Austin from India | Flowers, Cakes & Hampers | UsaRakhi",
    "description": "Send gifts to Austin from India or anywhere: flowers, cakes and gourmet hampers. Packed in the USA and shipped as domestic parcels. Pay in USD or INR.",
    "h1": "Send Gifts to Austin",
    "paragraphs": [
      "If someone you care about lives in Austin, UsaRakhi makes it easy to send gifts to Austin from India. Choose flowers, a cake or a hamper, enter the delivery address, and we pack the gift in the United States and ship it inside the country.",
      "Austin is a city of students and young professionals who often live far from family, which makes a surprise gift from home feel even sweeter."
    ],
    "sections": [
      {
        "heading": "Gifts You Can Send to Austin",
        "paragraphs": [
          "Everything is chosen online, and every product page lists exactly what gets packed. For Austin we have three kinds of gifts:"
        ],
        "items": [
          "Flowers: bouquets for every mood, such as Sweet Moments Bouquet, with vase details on the product page.",
          "Cakes: Cookies and Cream Cheesecake and other favourites, with Next Day, 2nd Day or Saturday Next Day delivery chosen at checkout.",
          "Hampers: gourmet baskets, chocolate boxes and festive collections, such as Happy Candy Box."
        ],
        "afterItems": [
          "The catalog changes through the year, so check each listing before you order. If you are ready to choose, you can send a gift hamper to Austin from the full collection and pick what suits the person best."
        ]
      },
      {
        "heading": "Popular Occasions for Gifts in Austin",
        "paragraphs": [
          "People in Austin receive our gifts for birthdays, graduations, job offers and friend get-togethers. A gift that arrives at the door shows you remembered, even when you cannot be there in person."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "How Gift Delivery in Austin Works",
        "paragraphs": [
          "Every gift is packed in the United States, so there is no international customs shipment for the recipient. Flowers and hampers are in transit for about 5 business days after the order leaves our team, and cakes use the delivery method you choose at checkout. The cart shows the shipping amount before you pay.",
          "Most orders are prepared on the same business day or the next, and weekends are not processing days. We do not guarantee a specific calendar date, so enter the full street address, ZIP code, apartment or unit number and a phone number for the recipient. Around holidays, carriers are busy and weather can add time, so order several business days ahead."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "Order Gifts Online for Austin from India",
        "paragraphs": [
          "Choose a gift, add it to the cart, enter the recipient's address in Austin and pay in USD or INR. Payment is by Razorpay, including UPI, or by USD card through Stripe. An order placed from India is still packed in the United States and delivered inside the country. Want to add more? You can also send flowers to Austin in the same cart, and each gift keeps its own shipping charge."
        ],
        "items": [],
        "afterItems": []
      }
    ],
    "faqs": [
      {
        "q": "Can I send gifts to Austin from India?",
        "a": "Yes. Place the order on UsaRakhi and enter the recipient's address in Austin. The gift is packed in the United States and shipped inside the country."
      },
      {
        "q": "What gifts can I send to Austin?",
        "a": "You can send flowers, cakes and gift hampers, including seasonal gifts for Christmas and New Year. Open a product page to see exactly what is packed."
      },
      {
        "q": "How long does delivery to Austin take?",
        "a": "Flowers and hampers are in transit for about 5 business days after the order leaves our team. Cakes use the delivery method you choose at checkout: Next Day, 2nd Day or Saturday Next Day. We do not guarantee a specific calendar date."
      },
      {
        "q": "Can I send a gift to an apartment or an office in Austin?",
        "a": "Yes, enter the unit number or suite and a phone number for the recipient so the carrier can reach them. For an office, check that someone is there to receive the parcel."
      },
      {
        "q": "How can I check that my gift can be delivered to my address in Austin?",
        "a": "Enter the full address and ZIP code when you order, and the checkout shows the delivery options for it. If you are unsure, contact us before you place the order."
      },
      {
        "q": "Will the recipient have to pay customs or import duty?",
        "a": "No. Gifts are packed in the United States and shipped as domestic parcels, so there is no international customs shipment for the recipient."
      }
    ],
    "links": [
      {
        "phrase": "send a gift hamper to Austin",
        "href": "/hampers-to-usa"
      },
      {
        "phrase": "send flowers to Austin",
        "href": "/flower-to-usa"
      }
    ]
  },
  "/send-gifts-to-atlanta": {
    "path": "/send-gifts-to-atlanta",
    "title": "Send Gifts to Atlanta from India | Flowers, Cakes & Hampers | UsaRakhi",
    "description": "Send gifts to Atlanta from India or anywhere: flowers, cakes and gourmet hampers. Packed in the USA and shipped as domestic parcels. Pay in USD or INR.",
    "h1": "Send Gifts to Atlanta",
    "paragraphs": [
      "Looking for a way to surprise a loved one in Atlanta from far away? UsaRakhi lets you send gifts to Atlanta from India or anywhere else. The gift is packed in the United States and shipped as a domestic parcel, so nothing has to clear international customs.",
      "Atlanta is a busy, growing city with many families from India, and celebrations here often bring relatives and friends together."
    ],
    "sections": [
      {
        "heading": "Gifts You Can Send to Atlanta",
        "paragraphs": [
          "Everything is chosen online, and every product page lists exactly what gets packed. For Atlanta we have three kinds of gifts:"
        ],
        "items": [
          "Flowers: bouquets for every mood, such as Golden Sunset Blooms, with vase details on the product page.",
          "Cakes: Tiramisu Classico Cake and other favourites, with Next Day, 2nd Day or Saturday Next Day delivery chosen at checkout.",
          "Hampers: gourmet baskets, chocolate boxes and festive collections, such as Gourmet Bliss Gift Basket."
        ],
        "afterItems": [
          "The catalog changes through the year, so check each listing before you order. If you are ready to choose, you can send a cake to Atlanta from the full collection and pick what suits the person best."
        ]
      },
      {
        "heading": "Popular Occasions for Gifts in Atlanta",
        "paragraphs": [
          "People in Atlanta receive our gifts for birthdays, festivals, anniversaries and family dinners. A gift that arrives at the door shows you remembered, even when you cannot be there in person."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "How Gift Delivery in Atlanta Works",
        "paragraphs": [
          "Every gift is packed in the United States, so there is no international customs shipment for the recipient. Flowers and hampers are in transit for about 5 business days after the order leaves our team, and cakes use the delivery method you choose at checkout. The cart shows the shipping amount before you pay.",
          "Most orders are prepared on the same business day or the next, and weekends are not processing days. We do not guarantee a specific calendar date, so enter the full street address, ZIP code, apartment or unit number and a phone number for the recipient. Around holidays, carriers are busy and weather can add time, so order several business days ahead."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "Order Gifts Online for Atlanta from India",
        "paragraphs": [
          "Choose a gift, add it to the cart, enter the recipient's address in Atlanta and pay in USD or INR. Payment is by Razorpay, including UPI, or by USD card through Stripe. An order placed from India is still packed in the United States and delivered inside the country. Want to add more? You can also send a gift hamper to Atlanta in the same cart, and each gift keeps its own shipping charge."
        ],
        "items": [],
        "afterItems": []
      }
    ],
    "faqs": [
      {
        "q": "Can I send gifts to Atlanta from India?",
        "a": "Yes. Place the order on UsaRakhi and enter the recipient's address in Atlanta. The gift is packed in the United States and shipped inside the country."
      },
      {
        "q": "What gifts can I send to Atlanta?",
        "a": "You can send flowers, cakes and gift hampers, including seasonal gifts for Christmas and New Year. Open a product page to see exactly what is packed."
      },
      {
        "q": "How long does delivery to Atlanta take?",
        "a": "Flowers and hampers are in transit for about 5 business days after the order leaves our team. Cakes use the delivery method you choose at checkout: Next Day, 2nd Day or Saturday Next Day. We do not guarantee a specific calendar date."
      },
      {
        "q": "Can I send a gift to an apartment or an office in Atlanta?",
        "a": "Yes, enter the unit number or suite and a phone number for the recipient so the carrier can reach them. For an office, check that someone is there to receive the parcel."
      },
      {
        "q": "How can I check that my gift can be delivered to my address in Atlanta?",
        "a": "Enter the full address and ZIP code when you order, and the checkout shows the delivery options for it. If you are unsure, contact us before you place the order."
      },
      {
        "q": "Will the recipient have to pay customs or import duty?",
        "a": "No. Gifts are packed in the United States and shipped as domestic parcels, so there is no international customs shipment for the recipient."
      }
    ],
    "links": [
      {
        "phrase": "send a cake to Atlanta",
        "href": "/cakes-to-usa"
      },
      {
        "phrase": "send a gift hamper to Atlanta",
        "href": "/hampers-to-usa"
      }
    ]
  },
  "/send-gifts-to-seattle": {
    "path": "/send-gifts-to-seattle",
    "title": "Send Gifts to Seattle from India | Flowers, Cakes & Hampers | UsaRakhi",
    "description": "Send gifts to Seattle from India or anywhere: flowers, cakes and gourmet hampers. Packed in the USA and shipped as domestic parcels. Pay in USD or INR.",
    "h1": "Send Gifts to Seattle",
    "paragraphs": [
      "Distance should not stop you from celebrating with the people you love in Seattle. With UsaRakhi, you can send gifts to Seattle from India or from any other country: pick a gift, enter the recipient's address, and we pack it in the United States and ship it as a domestic parcel.",
      "Seattle's cool, grey weather makes fresh flowers and warm treats especially cheering, and many students and professionals here are far from home."
    ],
    "sections": [
      {
        "heading": "Gifts You Can Send to Seattle",
        "paragraphs": [
          "Everything is chosen online, and every product page lists exactly what gets packed. For Seattle we have three kinds of gifts:"
        ],
        "items": [
          "Flowers: bouquets for every mood, such as Love in Full Bloom, with vase details on the product page.",
          "Cakes: Carrot Cake and other favourites, with Next Day, 2nd Day or Saturday Next Day delivery chosen at checkout.",
          "Hampers: gourmet baskets, chocolate boxes and festive collections, such as The Ultimate Chocolate Treat."
        ],
        "afterItems": [
          "The catalog changes through the year, so check each listing before you order. If you are ready to choose, you can send flowers to Seattle from the full collection and pick what suits the person best."
        ]
      },
      {
        "heading": "Popular Occasions for Gifts in Seattle",
        "paragraphs": [
          "People in Seattle receive our gifts for birthdays, Diwali, anniversaries and cosy evenings at home. A gift that arrives at the door shows you remembered, even when you cannot be there in person."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "How Gift Delivery in Seattle Works",
        "paragraphs": [
          "Every gift is packed in the United States, so there is no international customs shipment for the recipient. Flowers and hampers are in transit for about 5 business days after the order leaves our team, and cakes use the delivery method you choose at checkout. The cart shows the shipping amount before you pay.",
          "Most orders are prepared on the same business day or the next, and weekends are not processing days. We do not guarantee a specific calendar date, so enter the full street address, ZIP code, apartment or unit number and a phone number for the recipient. Around holidays, carriers are busy and weather can add time, so order several business days ahead."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "Order Gifts Online for Seattle from India",
        "paragraphs": [
          "Choose a gift, add it to the cart, enter the recipient's address in Seattle and pay in USD or INR. Payment is by Razorpay, including UPI, or by USD card through Stripe. An order placed from India is still packed in the United States and delivered inside the country. Want to add more? You can also order cakes to Seattle in the same cart, and each gift keeps its own shipping charge."
        ],
        "items": [],
        "afterItems": []
      }
    ],
    "faqs": [
      {
        "q": "Can I send gifts to Seattle from India?",
        "a": "Yes. Place the order on UsaRakhi and enter the recipient's address in Seattle. The gift is packed in the United States and shipped inside the country."
      },
      {
        "q": "What gifts can I send to Seattle?",
        "a": "You can send flowers, cakes and gift hampers, including seasonal gifts for Christmas and New Year. Open a product page to see exactly what is packed."
      },
      {
        "q": "How long does delivery to Seattle take?",
        "a": "Flowers and hampers are in transit for about 5 business days after the order leaves our team. Cakes use the delivery method you choose at checkout: Next Day, 2nd Day or Saturday Next Day. We do not guarantee a specific calendar date."
      },
      {
        "q": "Can I send a gift to an apartment or an office in Seattle?",
        "a": "Yes, enter the unit number or suite and a phone number for the recipient so the carrier can reach them. For an office, check that someone is there to receive the parcel."
      },
      {
        "q": "How can I check that my gift can be delivered to my address in Seattle?",
        "a": "Enter the full address and ZIP code when you order, and the checkout shows the delivery options for it. If you are unsure, contact us before you place the order."
      },
      {
        "q": "Will the recipient have to pay customs or import duty?",
        "a": "No. Gifts are packed in the United States and shipped as domestic parcels, so there is no international customs shipment for the recipient."
      }
    ],
    "links": [
      {
        "phrase": "send flowers to Seattle",
        "href": "/flower-to-usa"
      },
      {
        "phrase": "order cakes to Seattle",
        "href": "/cakes-to-usa"
      }
    ]
  },
  "/send-gifts-to-edison-nj": {
    "path": "/send-gifts-to-edison-nj",
    "title": "Send Gifts to Edison, NJ from India | Flowers, Cakes & Hampers | UsaRakhi",
    "description": "Send gifts to Edison, NJ from India or anywhere: flowers, cakes and gourmet hampers. Packed in the USA and shipped as domestic parcels. Pay in USD or INR.",
    "h1": "Send Gifts to Edison, NJ",
    "paragraphs": [
      "If someone you care about lives in Edison, NJ, UsaRakhi makes it easy to send gifts to Edison, NJ from India. Choose flowers, a cake or a hamper, enter the delivery address, and we pack the gift in the United States and ship it inside the country.",
      "Edison is known for its large Indian community and a lively festival calendar, so a gift for Diwali, Rakhi or a birthday fits right into the celebrations."
    ],
    "sections": [
      {
        "heading": "Gifts You Can Send to Edison, NJ",
        "paragraphs": [
          "Everything is chosen online, and every product page lists exactly what gets packed. For Edison, NJ we have three kinds of gifts:"
        ],
        "items": [
          "Flowers: bouquets for every mood, such as Pink Love Bouquet, with vase details on the product page.",
          "Cakes: Red Velvet Chocolate Cake and other favourites, with Next Day, 2nd Day or Saturday Next Day delivery chosen at checkout.",
          "Hampers: gourmet baskets, chocolate boxes and festive collections, such as Festive Flavors Collection."
        ],
        "afterItems": [
          "The catalog changes through the year, so check each listing before you order. If you are ready to choose, you can send a gift hamper to Edison, NJ from the full collection and pick what suits the person best."
        ]
      },
      {
        "heading": "Popular Occasions for Gifts in Edison, NJ",
        "paragraphs": [
          "People in Edison, NJ receive our gifts for Diwali, Rakhi, weddings, anniversaries and birthdays. A gift that arrives at the door shows you remembered, even when you cannot be there in person."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "How Gift Delivery in Edison, NJ Works",
        "paragraphs": [
          "Every gift is packed in the United States, so there is no international customs shipment for the recipient. Flowers and hampers are in transit for about 5 business days after the order leaves our team, and cakes use the delivery method you choose at checkout. The cart shows the shipping amount before you pay.",
          "Most orders are prepared on the same business day or the next, and weekends are not processing days. We do not guarantee a specific calendar date, so enter the full street address, ZIP code, apartment or unit number and a phone number for the recipient. Around holidays, carriers are busy and weather can add time, so order several business days ahead."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "Order Gifts Online for Edison, NJ from India",
        "paragraphs": [
          "Choose a gift, add it to the cart, enter the recipient's address in Edison, NJ and pay in USD or INR. Payment is by Razorpay, including UPI, or by USD card through Stripe. An order placed from India is still packed in the United States and delivered inside the country. Want to add more? You can also send flowers to Edison, NJ in the same cart, and each gift keeps its own shipping charge."
        ],
        "items": [],
        "afterItems": []
      }
    ],
    "faqs": [
      {
        "q": "Can I send gifts to Edison, NJ from India?",
        "a": "Yes. Place the order on UsaRakhi and enter the recipient's address in Edison, NJ. The gift is packed in the United States and shipped inside the country."
      },
      {
        "q": "What gifts can I send to Edison, NJ?",
        "a": "You can send flowers, cakes and gift hampers, including seasonal gifts for Christmas and New Year. Open a product page to see exactly what is packed."
      },
      {
        "q": "How long does delivery to Edison, NJ take?",
        "a": "Flowers and hampers are in transit for about 5 business days after the order leaves our team. Cakes use the delivery method you choose at checkout: Next Day, 2nd Day or Saturday Next Day. We do not guarantee a specific calendar date."
      },
      {
        "q": "Can I send a gift to an apartment or an office in Edison, NJ?",
        "a": "Yes, enter the unit number or suite and a phone number for the recipient so the carrier can reach them. For an office, check that someone is there to receive the parcel."
      },
      {
        "q": "How can I check that my gift can be delivered to my address in Edison, NJ?",
        "a": "Enter the full address and ZIP code when you order, and the checkout shows the delivery options for it. If you are unsure, contact us before you place the order."
      },
      {
        "q": "Will the recipient have to pay customs or import duty?",
        "a": "No. Gifts are packed in the United States and shipped as domestic parcels, so there is no international customs shipment for the recipient."
      }
    ],
    "links": [
      {
        "phrase": "send a gift hamper to Edison, NJ",
        "href": "/hampers-to-usa"
      },
      {
        "phrase": "send flowers to Edison, NJ",
        "href": "/flower-to-usa"
      }
    ]
  },
  "/send-gifts-to-jersey-city": {
    "path": "/send-gifts-to-jersey-city",
    "title": "Send Gifts to Jersey City from India | Flowers, Cakes & Hampers | UsaRakhi",
    "description": "Send gifts to Jersey City from India or anywhere: flowers, cakes and gourmet hampers. Packed in the USA and shipped as domestic parcels. Pay in USD or INR.",
    "h1": "Send Gifts to Jersey City",
    "paragraphs": [
      "Looking for a way to surprise a loved one in Jersey City from far away? UsaRakhi lets you send gifts to Jersey City from India or anywhere else. The gift is packed in the United States and shipped as a domestic parcel, so nothing has to clear international customs.",
      "Jersey City has a large Indian community and many apartment buildings, so remember to enter the unit number and a phone number when you order."
    ],
    "sections": [
      {
        "heading": "Gifts You Can Send to Jersey City",
        "paragraphs": [
          "Everything is chosen online, and every product page lists exactly what gets packed. For Jersey City we have three kinds of gifts:"
        ],
        "items": [
          "Flowers: bouquets for every mood, such as Color Splash Bouquet, with vase details on the product page.",
          "Cakes: New York Cheesecake and other favourites, with Next Day, 2nd Day or Saturday Next Day delivery chosen at checkout.",
          "Hampers: gourmet baskets, chocolate boxes and festive collections, such as Happy Candy Box."
        ],
        "afterItems": [
          "The catalog changes through the year, so check each listing before you order. If you are ready to choose, you can send a cake to Jersey City from the full collection and pick what suits the person best."
        ]
      },
      {
        "heading": "Popular Occasions for Gifts in Jersey City",
        "paragraphs": [
          "People in Jersey City receive our gifts for birthdays, festivals, anniversaries and housewarmings. A gift that arrives at the door shows you remembered, even when you cannot be there in person."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "How Gift Delivery in Jersey City Works",
        "paragraphs": [
          "Every gift is packed in the United States, so there is no international customs shipment for the recipient. Flowers and hampers are in transit for about 5 business days after the order leaves our team, and cakes use the delivery method you choose at checkout. The cart shows the shipping amount before you pay.",
          "Most orders are prepared on the same business day or the next, and weekends are not processing days. We do not guarantee a specific calendar date, so enter the full street address, ZIP code, apartment or unit number and a phone number for the recipient. Around holidays, carriers are busy and weather can add time, so order several business days ahead."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "Order Gifts Online for Jersey City from India",
        "paragraphs": [
          "Choose a gift, add it to the cart, enter the recipient's address in Jersey City and pay in USD or INR. Payment is by Razorpay, including UPI, or by USD card through Stripe. An order placed from India is still packed in the United States and delivered inside the country. Want to add more? You can also send a gift hamper to Jersey City in the same cart, and each gift keeps its own shipping charge."
        ],
        "items": [],
        "afterItems": []
      }
    ],
    "faqs": [
      {
        "q": "Can I send gifts to Jersey City from India?",
        "a": "Yes. Place the order on UsaRakhi and enter the recipient's address in Jersey City. The gift is packed in the United States and shipped inside the country."
      },
      {
        "q": "What gifts can I send to Jersey City?",
        "a": "You can send flowers, cakes and gift hampers, including seasonal gifts for Christmas and New Year. Open a product page to see exactly what is packed."
      },
      {
        "q": "How long does delivery to Jersey City take?",
        "a": "Flowers and hampers are in transit for about 5 business days after the order leaves our team. Cakes use the delivery method you choose at checkout: Next Day, 2nd Day or Saturday Next Day. We do not guarantee a specific calendar date."
      },
      {
        "q": "Can I send a gift to an apartment or an office in Jersey City?",
        "a": "Yes, enter the unit number or suite and a phone number for the recipient so the carrier can reach them. For an office, check that someone is there to receive the parcel."
      },
      {
        "q": "How can I check that my gift can be delivered to my address in Jersey City?",
        "a": "Enter the full address and ZIP code when you order, and the checkout shows the delivery options for it. If you are unsure, contact us before you place the order."
      },
      {
        "q": "Will the recipient have to pay customs or import duty?",
        "a": "No. Gifts are packed in the United States and shipped as domestic parcels, so there is no international customs shipment for the recipient."
      }
    ],
    "links": [
      {
        "phrase": "send a cake to Jersey City",
        "href": "/cakes-to-usa"
      },
      {
        "phrase": "send a gift hamper to Jersey City",
        "href": "/hampers-to-usa"
      }
    ]
  },
  "/send-gifts-to-washington-dc": {
    "path": "/send-gifts-to-washington-dc",
    "title": "Send Gifts to Washington DC from India | Flowers, Cakes & Hampers | UsaRakhi",
    "description": "Send gifts to Washington DC from India or anywhere: flowers, cakes and gourmet hampers. Packed in the USA and shipped as domestic parcels. Pay in USD or INR.",
    "h1": "Send Gifts to Washington DC",
    "paragraphs": [
      "Distance should not stop you from celebrating with the people you love in Washington DC. With UsaRakhi, you can send gifts to Washington DC from India or from any other country: pick a gift, enter the recipient's address, and we pack it in the United States and ship it as a domestic parcel.",
      "Washington DC is home to many students and professionals who live in apartments and work long hours, so a gift at the door is a lovely surprise."
    ],
    "sections": [
      {
        "heading": "Gifts You Can Send to Washington DC",
        "paragraphs": [
          "Everything is chosen online, and every product page lists exactly what gets packed. For Washington DC we have three kinds of gifts:"
        ],
        "items": [
          "Flowers: bouquets for every mood, such as Blush & Bloom Bouquet, with vase details on the product page.",
          "Cakes: Tiramisu Classico Cake and other favourites, with Next Day, 2nd Day or Saturday Next Day delivery chosen at checkout.",
          "Hampers: gourmet baskets, chocolate boxes and festive collections, such as Gourmet Bliss Gift Basket."
        ],
        "afterItems": [
          "The catalog changes through the year, so check each listing before you order. If you are ready to choose, you can send flowers to Washington DC from the full collection and pick what suits the person best."
        ]
      },
      {
        "heading": "Popular Occasions for Gifts in Washington DC",
        "paragraphs": [
          "People in Washington DC receive our gifts for birthdays, graduations, work milestones and festivals. A gift that arrives at the door shows you remembered, even when you cannot be there in person."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "How Gift Delivery in Washington DC Works",
        "paragraphs": [
          "Every gift is packed in the United States, so there is no international customs shipment for the recipient. Flowers and hampers are in transit for about 5 business days after the order leaves our team, and cakes use the delivery method you choose at checkout. The cart shows the shipping amount before you pay.",
          "Most orders are prepared on the same business day or the next, and weekends are not processing days. We do not guarantee a specific calendar date, so enter the full street address, ZIP code, apartment or unit number and a phone number for the recipient. Around holidays, carriers are busy and weather can add time, so order several business days ahead."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "Order Gifts Online for Washington DC from India",
        "paragraphs": [
          "Choose a gift, add it to the cart, enter the recipient's address in Washington DC and pay in USD or INR. Payment is by Razorpay, including UPI, or by USD card through Stripe. An order placed from India is still packed in the United States and delivered inside the country. Want to add more? You can also order cakes to Washington DC in the same cart, and each gift keeps its own shipping charge."
        ],
        "items": [],
        "afterItems": []
      }
    ],
    "faqs": [
      {
        "q": "Can I send gifts to Washington DC from India?",
        "a": "Yes. Place the order on UsaRakhi and enter the recipient's address in Washington DC. The gift is packed in the United States and shipped inside the country."
      },
      {
        "q": "What gifts can I send to Washington DC?",
        "a": "You can send flowers, cakes and gift hampers, including seasonal gifts for Christmas and New Year. Open a product page to see exactly what is packed."
      },
      {
        "q": "How long does delivery to Washington DC take?",
        "a": "Flowers and hampers are in transit for about 5 business days after the order leaves our team. Cakes use the delivery method you choose at checkout: Next Day, 2nd Day or Saturday Next Day. We do not guarantee a specific calendar date."
      },
      {
        "q": "Can I send a gift to an apartment or an office in Washington DC?",
        "a": "Yes, enter the unit number or suite and a phone number for the recipient so the carrier can reach them. For an office, check that someone is there to receive the parcel."
      },
      {
        "q": "How can I check that my gift can be delivered to my address in Washington DC?",
        "a": "Enter the full address and ZIP code when you order, and the checkout shows the delivery options for it. If you are unsure, contact us before you place the order."
      },
      {
        "q": "Will the recipient have to pay customs or import duty?",
        "a": "No. Gifts are packed in the United States and shipped as domestic parcels, so there is no international customs shipment for the recipient."
      }
    ],
    "links": [
      {
        "phrase": "send flowers to Washington DC",
        "href": "/flower-to-usa"
      },
      {
        "phrase": "order cakes to Washington DC",
        "href": "/cakes-to-usa"
      }
    ]
  },
  "/send-gifts-to-fairfax-virginia": {
    "path": "/send-gifts-to-fairfax-virginia",
    "title": "Send Gifts to Fairfax, VA from India | Flowers, Cakes & Hampers | UsaRakhi",
    "description": "Send gifts to Fairfax, VA from India or anywhere: flowers, cakes and gourmet hampers. Packed in the USA and shipped as domestic parcels. Pay in USD or INR.",
    "h1": "Send Gifts to Fairfax, VA",
    "paragraphs": [
      "If someone you care about lives in Fairfax, VA, UsaRakhi makes it easy to send gifts to Fairfax, VA from India. Choose flowers, a cake or a hamper, enter the delivery address, and we pack the gift in the United States and ship it inside the country.",
      "Fairfax and Northern Virginia have many families with roots in India, and festivals and birthdays are often celebrated with the whole community."
    ],
    "sections": [
      {
        "heading": "Gifts You Can Send to Fairfax, VA",
        "paragraphs": [
          "Everything is chosen online, and every product page lists exactly what gets packed. For Fairfax, VA we have three kinds of gifts:"
        ],
        "items": [
          "Flowers: bouquets for every mood, such as Love in Full Bloom, with vase details on the product page.",
          "Cakes: Carrot Cake and other favourites, with Next Day, 2nd Day or Saturday Next Day delivery chosen at checkout.",
          "Hampers: gourmet baskets, chocolate boxes and festive collections, such as Festive Flavors Collection."
        ],
        "afterItems": [
          "The catalog changes through the year, so check each listing before you order. If you are ready to choose, you can send a gift hamper to Fairfax, VA from the full collection and pick what suits the person best."
        ]
      },
      {
        "heading": "Popular Occasions for Gifts in Fairfax, VA",
        "paragraphs": [
          "People in Fairfax, VA receive our gifts for birthdays, Diwali, anniversaries and family get-togethers. A gift that arrives at the door shows you remembered, even when you cannot be there in person."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "How Gift Delivery in Fairfax, VA Works",
        "paragraphs": [
          "Every gift is packed in the United States, so there is no international customs shipment for the recipient. Flowers and hampers are in transit for about 5 business days after the order leaves our team, and cakes use the delivery method you choose at checkout. The cart shows the shipping amount before you pay.",
          "Most orders are prepared on the same business day or the next, and weekends are not processing days. We do not guarantee a specific calendar date, so enter the full street address, ZIP code, apartment or unit number and a phone number for the recipient. Around holidays, carriers are busy and weather can add time, so order several business days ahead."
        ],
        "items": [],
        "afterItems": []
      },
      {
        "heading": "Order Gifts Online for Fairfax, VA from India",
        "paragraphs": [
          "Choose a gift, add it to the cart, enter the recipient's address in Fairfax, VA and pay in USD or INR. Payment is by Razorpay, including UPI, or by USD card through Stripe. An order placed from India is still packed in the United States and delivered inside the country. Want to add more? You can also send flowers to Fairfax, VA in the same cart, and each gift keeps its own shipping charge."
        ],
        "items": [],
        "afterItems": []
      }
    ],
    "faqs": [
      {
        "q": "Can I send gifts to Fairfax, VA from India?",
        "a": "Yes. Place the order on UsaRakhi and enter the recipient's address in Fairfax, VA. The gift is packed in the United States and shipped inside the country."
      },
      {
        "q": "What gifts can I send to Fairfax, VA?",
        "a": "You can send flowers, cakes and gift hampers, including seasonal gifts for Christmas and New Year. Open a product page to see exactly what is packed."
      },
      {
        "q": "How long does delivery to Fairfax, VA take?",
        "a": "Flowers and hampers are in transit for about 5 business days after the order leaves our team. Cakes use the delivery method you choose at checkout: Next Day, 2nd Day or Saturday Next Day. We do not guarantee a specific calendar date."
      },
      {
        "q": "Can I send a gift to an apartment or an office in Fairfax, VA?",
        "a": "Yes, enter the unit number or suite and a phone number for the recipient so the carrier can reach them. For an office, check that someone is there to receive the parcel."
      },
      {
        "q": "How can I check that my gift can be delivered to my address in Fairfax, VA?",
        "a": "Enter the full address and ZIP code when you order, and the checkout shows the delivery options for it. If you are unsure, contact us before you place the order."
      },
      {
        "q": "Will the recipient have to pay customs or import duty?",
        "a": "No. Gifts are packed in the United States and shipped as domestic parcels, so there is no international customs shipment for the recipient."
      }
    ],
    "links": [
      {
        "phrase": "send a gift hamper to Fairfax, VA",
        "href": "/hampers-to-usa"
      },
      {
        "phrase": "send flowers to Fairfax, VA",
        "href": "/flower-to-usa"
      }
    ]
  }
};

export function sheetArticle(path: string): SheetArticle {
  const article = sheetArticles[path];
  if (!article) throw new Error(`Missing sheet article for ${path}`);
  return article;
}
