export type MenuItem = {
    id: string;
    name: string;
    desc: string;
    price: number;
    category: string;
    img: string;
    tag?: string;
    bestseller?: boolean;
};

export type Review = {
    name: string;
    area: string;
    stars: number;
    text: string;
};

export type Category = {
    name: "Biryani" | "Pulao" | "Sides" | "Drinks";
    slug: string;
    blurb: string;
};

const menuItems = [
    // ---- Biryani ----
    {
        id: "chicken-biryani-single",
        name: "Chicken Biryani (Single)",
        desc: "Steamed basmati layered with our signature Karachi masala, juicy chicken and masala aloo.",
        price: 250,
        category: "Biryani",
        img: "/images/menu/chicken-biryani.jpg",
        tag: "Bestseller",
        bestseller: true
    },
    {
        id: "chicken-biryani-double",
        name: "Chicken Biryani (Double)",
        desc: "Double rice, double chicken — built for the serious biryani lover’s appetite.",
        price: 450,
        category: "Biryani",
        img: "/images/menu/chicken-biryani.jpg"
    },
    {
        id: "beef-biryani-single",
        name: "Beef Biryani (Single)",
        desc: "Slow-cooked tender beef with fragrant rice, fried onions and our house spice blend.",
        price: 300,
        category: "Biryani",
        img: "/images/menu/beef-biryani.jpg",
        tag: "Bestseller",
        bestseller: true
    },
    {
        id: "beef-biryani-double",
        name: "Beef Biryani (Double)",
        desc: "A heaping double serving of our famous beef biryani. Bring your appetite.",
        price: 550,
        category: "Biryani",
        img: "/images/menu/beef-biryani.jpg"
    },
    {
        id: "special-masala-biryani",
        name: "Special Karachi Masala Biryani",
        desc: "Extra masala, double aloo and a fiery kick — our boldest plate on the menu.",
        price: 350,
        category: "Biryani",
        img: "/images/menu/masala-biryani.jpg",
        tag: "Spicy",
        bestseller: true
    },
    {
        id: "egg-biryani",
        name: "Egg Biryani",
        desc: "Light, comforting biryani with masala-boiled eggs. A homestyle classic.",
        price: 220,
        category: "Biryani",
        img: "/images/menu/egg-biryani.jpg",
        tag: "New"
    },
    // ---- Pulao ----
    {
        id: "chicken-pulao",
        name: "Chicken Pulao",
        desc: "Yakhni-rich pulao with succulent chicken — aromatic, light and full of flavour.",
        price: 280,
        category: "Pulao",
        img: "/images/menu/chicken-pulao.jpg",
        bestseller: true
    },
    {
        id: "beef-pulao",
        name: "Beef Pulao",
        desc: "Tender beef simmered in whole spices, tossed through perfect separate grains.",
        price: 320,
        category: "Pulao",
        img: "/images/menu/beef-pulao.jpg"
    },
    {
        id: "yakhni-pulao",
        name: "Yakhni Pulao",
        desc: "Silky stock-cooked pulao with gentle spices. Comfort in every bite.",
        price: 250,
        category: "Pulao",
        img: "/images/menu/yakhni-pulao.jpg"
    },
    // ---- Sides ----
    {
        id: "raita",
        name: "Fresh Dahi Raita",
        desc: "Cool whisked yogurt with roasted cumin — the biryani’s best friend.",
        price: 50,
        category: "Sides",
        img: "/images/menu/raita.jpg"
    },
    {
        id: "kachumber-salad",
        name: "Kachumber Salad",
        desc: "Crunchy onion, tomato and cucumber with a squeeze of lemon.",
        price: 40,
        category: "Sides",
        img: "/images/menu/salad.jpg"
    },
    {
        id: "green-chutney",
        name: "Green Chutney",
        desc: "Fresh coriander, mint and green chilli. Proper desi heat.",
        price: 30,
        category: "Sides",
        img: "/images/menu/chutney.jpg",
        tag: "Spicy"
    },
    {
        id: "extra-aloo",
        name: "Extra Masala Aloo",
        desc: "More of those spiced biryani potatoes everyone fights over.",
        price: 40,
        category: "Sides",
        img: "/images/menu/aloo.jpg"
    },
    // ---- Drinks ----
    {
        id: "coke",
        name: "Coca-Cola 345ml",
        desc: "Chilled classic cola — the perfect biryani partner.",
        price: 80,
        category: "Drinks",
        img: "/images/menu/coke.jpg"
    },
    {
        id: "sprite",
        name: "Sprite 345ml",
        desc: "Crisp lemon-lime fizz, served cold.",
        price: 80,
        category: "Drinks",
        img: "/images/menu/sprite.jpg"
    },
    {
        id: "water",
        name: "Mineral Water",
        desc: "Sealed bottled water, nicely chilled.",
        price: 50,
        category: "Drinks",
        img: "/images/menu/water.jpg"
    }
];
const categories: Category[] = [
    {
        name: "Biryani",
        slug: "biryani",
        blurb: "Our signature desi biryani"
    },
    {
        name: "Pulao",
        slug: "pulao",
        blurb: "Yakhni-style rice classics"
    },
    {
        name: "Sides",
        slug: "sides",
        blurb: "Raita, salad & chutney"
    },
    {
        name: "Drinks",
        slug: "drinks",
        blurb: "Cold & refreshing"
    }
];
const reviews = [
    {
        name: "Ahmed Raza",
        area: "Shabbir Town",
        stars: 5,
        text: "Biryani taste is amazing and the price is very reasonable. This is my go-to lunch spot now."
    },
    {
        name: "Fatima Khan",
        area: "Lahore",
        stars: 5,
        text: "Portion size is genuinely generous — one plate is a full meal. The masala is proper Karachi style."
    },
    {
        name: "Bilal Shah",
        area: "Nearby Area",
        stars: 4,
        text: "Fresh and hot every time I order. Their beef biryani is my weekly treat. Highly recommended."
    },
    {
        name: "Sana Tariq",
        area: "Lahore",
        stars: 5,
        text: "Ordered for the whole family — everyone loved it. Don’t skip the raita, it makes the plate."
    },
    {
        name: "Usman Ghani",
        area: "Shabbir Town",
        stars: 5,
        text: "Best budget biryani around. Ordering on WhatsApp took less than a minute."
    },
    {
        name: "Hira Aslam",
        area: "Lahore",
        stars: 4,
        text: "Flavourful masala and perfectly separate rice grains. Will definitely order again."
    },
    {
        name: "huzaifa nawaz",
        area: "Shabbir Town",
        stars: 2,
        text: "Biryani taste is amazing and the price is very reasonable. This is my go-to lunch spot now."
    }
];

export { categories, menuItems, reviews };
