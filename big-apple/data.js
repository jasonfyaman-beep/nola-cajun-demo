/* Big Apple Restaurant, menu and details from their Toast pages (Dec 2026). A = their older photo folder, B = newer one. */
window.BA = (() => {
const A = "restaurants/restaurant-238815000000000000/menu/", B = "menu_service/restaurants/15c82b9b-7cb3-487e-908a-1cb8e696a995/MenuItem/";
const LOC = {
  shrewsbury: {name:"Shrewsbury", addr:"378 Maple Ave #3107, Shrewsbury, MA 01545", note:"In The Marketplace, off Route 9", phone:"(774) 291-5171", tel:"+17742915171",
    order:"https://bigapple.toast.site/order/big-apple-shrewsbury-378-maple-ave", place:"ChIJUxZm7OUJ5IkRF3dR6Y1tzSY",
    maps:"https://www.google.com/maps/search/?api=1&query=Big+Apple+378+Maple+Ave+Shrewsbury+MA"},
  marlborough: {name:"Marlborough", addr:"890 Boston Post Rd E, Marlborough, MA 01752", note:"The original, on Route 20", phone:"(508) 229-2829", tel:"+15082292829",
    order:"https://bigapple.toast.site/order/big-apple-restaurant-890-boston-post-rd-e", place:"ChIJ0xCcbt3044kRtx2gwSj0JhQ",
    maps:"https://www.google.com/maps/search/?api=1&query=Big+Apple+Restaurant+890+Boston+Post+Rd+E+Marlborough+MA"}
};
const HOURS = [6, 14];   /* every day, both kitchens */
/* [name, price, description, photo] */
const MENU = {
  Breakfast: [
    ["Pancakes & waffles", [
      ["3 Pancakes", 10.95, "A full stack of homemade buttermilk pancakes.", B+"5314afe3-c4ac-491c-9394-8c86d9b1a74b.jpg"],
      ["Ricotta lemon curd pancakes", "", "Ricotta batter pancakes with strawberries and homemade lemon curd.", A+"images/item-30042899-cdd4-450b-9e33-1a05ebc9b195.jpg"],
      ["Cinnamon roll pancakes", "", "A full stack of cinnamon roll pancakes under white glaze.", A+"images/item-5f5a6a11-de94-49c2-bba8-42813c916dd4.jpg"],
      ["Waffle special", 14.95, "Homemade buttermilk waffle with an egg any style and your choice of meat.", A+"images/item-491fe3c2-07f9-40cd-9896-6773ea862ae5.jpg"],
      ["Chicken & waffles", 15.95, "Crispy house-breaded chicken thigh on a golden buttermilk waffle with maple butter.", A+"items/3/item-600000058384512273_1789412378.jpg"],
      ["S'mores waffle", 12.95, "Hershey's chocolate, toasted marshmallow and chocolate syrup.", A+"images/item-8e7582de-7d05-424c-b6f7-0568413a9b80.jpg"],
      ["Churro waffle", 12.95, "", A+"images/item-a62b438e-513c-48e1-9d26-fdb549774766.jpg"],
      ["Gluten-free waffle", 10.95, "Homemade gluten-free waffle.", A+"images/item-176655d8-abad-4708-be6d-9f74c9edc90b.jpg"],
      ["3 French toast", 10.95, "", A+"images/item-ab0a9f98-2ff3-44c9-8ee4-bdc4f1c93706.jpg"],
      ["Stuffed French toast", 13.95, "", A+"images/item-67bcde41-60be-4d09-a6be-1eb43f37ba82.jpg"],
      ["Potato cakes (9)", 9.25, "", A+"images/item-6b0e9f86-b012-4f5a-b954-ed3291223eeb.jpg"]
    ]],
    ["Eggs & omelets", [
      ["Eggs Benedict", 13.95, "Two poached eggs with smoked salmon, ham, bacon, sausage, hash or veggies, under hollandaise.", A+"images/item-0f255085-bd85-4e3f-a7e6-6758d3d607c2.jpg"],
      ["Big Apple melt", 13.95, "Two poached eggs and your meat under melted cheese on a toasted English muffin.", A+"images/item-8db7e921-b5ec-4fb2-b8ad-5cda07333688.jpg"],
      ["Steak and eggs", 17.95, "New York sirloin with two eggs any style, toast and home fries.", A+"images/item-2f9d2da6-3155-40e4-9dfd-8264bd925bd6.png"],
      ["2 eggs with corned beef hash", 12.95, "Two eggs any style with homemade corned beef hash.", A+"images/item-9966a15a-3f06-4fa4-a2fc-846db146d96b.jpg"],
      ["Shakshuka", 14.95, "", A+"images/item-c03c7292-4d98-4338-a727-ede584fdbe5f.jpg"],
      ["Big Apple omelet", 13.95, "Ham, bacon, sausage, tomato, peppers, onion, mushrooms, spinach and broccoli.", A+"images/item-f07ac6b3-a631-4bae-9c7a-5b1be677fa34.jpg"],
      ["Caprese omelet", 13.95, "Fresh basil, tomato, pesto and mozzarella with balsamic glaze.", A+"images/item-018d5585-1506-49c3-b6bc-3fd8d19f4618.jpg"],
      ["Western omelet", 13.95, "Ham, peppers and onions.", A+"images/item-72a4178d-d665-4d8f-b7c3-5f5240c744dc.jpg"],
      ["Greek omelet", 13.95, "Spinach, tomato, black olives and feta.", A+"images/item-d45fd323-4967-438a-bdcd-914fbe66b491.jpg"],
      ["Steak bomb omelet", 13.95, "Shaved steak, onion, pepper and mushrooms.", A+"images/item-765b296b-c4bd-463d-a7ac-670818f335aa.jpg"],
      ["Taco omelet", 13.95, "Ground beef, onion, pepper, salsa, cheddar, taco chips and sour cream.", A+"images/item-b18fbbfb-f44a-4822-99cb-5deeb846771f.jpg"],
      ["Veggie omelet", 13.95, "Tomato, peppers, onions, mushrooms, spinach and broccoli.", A+"images/item-5a35b2f6-b80a-45c6-bc28-d836653a1a0f.jpg"]
    ]],
    ["Burritos & sandwiches", [
      ["Chipotle steak & egg burrito", 13.95, "Eggs, jack cheese, shaved steak, onion, pepper and chipotle sauce.", A+"images/item-d0a05824-ed89-46a1-af28-aa7ed52b4687.jpg"],
      ["Meat-lover burrito", 13.95, "Eggs, American cheese, potato, ham, bacon and sausage.", A+"images/item-be2857ba-dd89-4824-b2b9-71174957a906.jpg"],
      ["Classic burrito", 13.95, "Egg, cheddar, onion, pepper, sausage and red pepper flakes.", A+"images/item-b099f2d4-4da3-4933-b284-4a1bdb0e0abe.jpg"],
      ["Veggie burrito", 13.95, "Eggs, cheddar, potato, mushroom, onion, pepper and fresh spinach.", B+"4ffc0cfd-916b-45a3-9fc9-0bdedca0c1d4.png"],
      ["Club breakfast sandwich", 14.95, "Three decks of egg, bacon, lettuce, tomato and mayo, with home fries.", B+"588f0d14-f079-4af1-8930-0ae97d8c290d.jpg"],
      ["Bacon, egg & cheese", 7.95, "", A+"items/0/item-600000051247241660_1774736923.jpg"],
      ["Shaved steak, egg & cheese", 7.95, "", B+"6e074600-8223-48d1-944d-feb322f19e6f.png"],
      ["Monte Cristo", 13.95, "Texas bread, deli ham and melted Swiss in a custardy egg dip.", A+"items/8/item-600000038423533288_1775079768.png"],
      ["Breakfast in a pocket", 13.95, "Three scrambled eggs in a pita with cheese and your meat.", A+"images/item-7ef62a51-7963-495e-9752-a4951f5eaf09.jpg"]
    ]],
    ["Specials & lighter", [
      ["Break the house", 15.95, "Two eggs any style, Texas French toast, two pancakes, home fries and bacon, ham or sausage.", A+"images/item-ac5862a0-fe68-43f4-b6f1-5ff7f83859a9.jpg"],
      ["Individual combo box", 15.95, "Chef's favorite: scrambled eggs with cheese, petite pancakes, sausage, bacon and home fries or fruit.", A+"images/item-1c89cdf5-5ec1-44e0-b302-4c666658325e.png"],
      ["Avocado toast", 10.95, "Mashed avocado, feta, cherry tomato, olive oil and salt.", A+"images/item-ec794dcc-8ba3-49c4-8792-497f53af9940.jpg"],
      ["Fruit parfait", 10.95, "", A+"images/item-1cc9ba98-06c2-436d-ae5e-db1517392e57.jpg"],
      ["Açaí bowl", 17.95, "", A+"images/item-aa894622-59cb-4306-b7e1-0e74478ea539.jpg"],
      ["Breakfast in bed box", 55, "10 petite pancakes, 10 scrambled eggs, 10 sausage, 10 bacon, waffles, fruit and home fries.", A+"images/item-3bc758b6-d3df-41a6-8976-0146afc80dbf.jpg"],
      ["Kids pancakes", 7.95, "Two small pancakes with home fries.", A+"images/item-ee32317f-4814-4d20-8976-71f11104ca68.png"],
      ["Kids French toast", 7.95, "Two kids French toast with home fries.", A+"images/item-d6735454-0fa9-4f3a-acf6-e68c62a17b8f.jpg"]
    ]],
    ["Sides", [
      ["Home fries", 5.95, "", A+"items/4/item-600000038423775344_1771032390.jpg"],
      ["Bacon", 4.95, "", A+"images/item-18d9f6ba-a61b-4081-bcb9-96662d19e022.jpg"],
      ["Sausage", 4.95, "", A+"images/item-dde19b54-c1ff-43db-86b2-5a480010edbc.jpg"],
      ["Side hash", 8.95, "", A+"images/item-0c9a0e6e-325a-4cf4-89da-55f87444fa5c.jpg"],
      ["Homemade muffin", 4.95, "", A+"images/item-57c3a864-05fc-4cb5-8a52-ef6f5cfcfbd9.jpg"],
      ["Cinnamon roll", 4.5, "", A+"items/8/item-600000038423816568_1774738875.png"],
      ["Fruit cup", "From $4.25", "Blueberries, strawberry, banana and peach.", A+"images/item-91717c3d-93da-48e5-a788-140b2ee6b9bf.jpg"],
      ["Pure maple syrup", 3.5, "", ""], ["Turkey bacon", 6.95, "", ""], ["Bagel", 3.5, "", ""], ["Oatmeal", 5.95, "", ""], ["Overnight oats", 6.95, "Made with almond milk.", ""]
    ]]
  ],
  Lunch: [
    ["Burgers", [
      ["Smash burger", 12.95, "", A+"images/item-bbf4120d-f704-4fdc-8203-e944f11f8ffb.jpg"],
      ["Bacon cheeseburger", 14.95, "With chips and a pickle; fries or onion rings for a little more.", A+"items/1/item-600000038423913911_1774736449.png"],
      ["Big Apple breakfast burger", 13.95, "With chips and a pickle.", B+"28967832-3ba8-41b5-ba8f-360b58d74913.png"],
      ["Mushroom Swiss burger", 14.5, "With chips and a pickle.", A+"items/3/item-600000038423913913_1747595390.png"],
      ["Cheeseburger", 12.95, "With chips and a pickle.", A+"items/3/item-600000038423908343_1747363949.jpg"],
      ["Hamburger", 11.95, "With chips and a pickle.", B+"2578703c-4486-4687-8ea7-d0882a690182.png"],
      ["Beyond burger", 17.95, "", ""], ["2 burger sliders", 12.95, "", ""]
    ]],
    ["Sandwiches & clubs", [
      ["Steak bomb", 12.95, "Shaved steak, onion, pepper, mushrooms and cheese on a homemade bun.", A+"items/9/item-600000038423991859_1774920206.png"],
      ["Hot pastrami", 13.95, "On a homemade gourmet deli roll.", A+"images/item-1273e7bb-72bc-488d-aafb-616b988d532d.jpg"],
      ["Honey BBQ chicken melt", 12.95, "Crispy honey BBQ chicken, bacon and cheddar on Texas bread.", A+"images/item-bfa6d294-31bc-4c4f-80d0-689d526f73ac.jpg"],
      ["B.L.T.A.", 12.95, "Bacon, lettuce, tomato and avocado.", A+"items/9/item-600000038424016009_1775555241.jpg"],
      ["Chicken parm sandwich", 14.95, "On a gourmet deli roll.", B+"bc465673-e9ba-4d82-8803-2f6baeff8eda.png"],
      ["Turkey club", 14.95, "Three decks high with bacon, lettuce, tomato and mayo, with fries or onion rings.", A+"items/2/item-600000038424096552_1775555654.jpg"],
      ["Cheeseburger club", 14.95, "Three decks high, with fries or onion rings.", A+"items/5/item-600000038424110465_1771453935.png"],
      ["Tuna melt", 12.95, "", A+"images/item-66336b26-6ec9-48ba-b43c-9ee0ffef2127.jpg"],
      ["Grilled cheese", 8.95, "", A+"images/item-648b690e-ed33-418b-b8c2-2665e439d043.jpg"]
    ]],
    ["Wraps & panini", [
      ["Grilled chicken panini", 14.95, "Fresh mozzarella, pesto and balsamic, pressed on ciabatta.", B+"ea9a1ff5-b9be-4077-a192-1ea54c293b52.png"],
      ["Tunacado panini", 14.95, "Albacore tuna, avocado, pesto and tomato on ciabatta.", B+"0809e564-0242-4c68-aaf9-8f86c2459522.jpg"],
      ["Shredded beef panini", 14.95, "Chipotle mayo, roasted red pepper, cheddar and American on ciabatta.", A+"items/5/item-600000038424284205_1763675071.png"],
      ["Bruschetta panini", 14.95, "Fresh mozzarella, grape tomatoes, basil, pesto and balsamic.", A+"items/5/item-600000038424285565_1747384294.png"],
      ["B.L.T.A. wrap", 15.95, "", B+"cc16ac3a-bc73-483f-bfd0-1558680c0e87.jpg"],
      ["Buffalo chicken wrap", 14.95, "With lettuce, tomato and blue cheese.", B+"6a22f825-ca89-4335-b2bf-699c7f141609.png"],
      ["Cranberry walnut chicken salad wrap", 14.95, "", A+"items/4/item-600000038423970364_1774919784.jpg"],
      ["Turkey and bacon wrap", 14.95, "", B+"0caa65b1-bc50-46d1-8247-049c692ab3aa.jpg"]
    ]],
    ["Plates, salads & soup", [
      ["Top sirloin (picanha) special", 17.95, "With up to three sides: jasmine rice, fries, mashed and more.", A+"images/item-d2502f02-bacf-4b46-8efd-e41841c4d2d5.jpg"],
      ["Meatloaf dinner", 15.95, "Homemade meatloaf with mashed potatoes and gravy.", A+"images/item-bdbfd16b-15b8-4fe0-acf5-2977dd9b4c0d.jpg"],
      ["Fish & chips", 17.95, "", B+"6684f1a5-24d4-4df6-8970-b0028a6fc87e.jpg"],
      ["Mac & cheese", 12.95, "Made to order with sharp cheddar and parmesan.", A+"images/item-759a72a5-32d8-4001-851a-b00f69ea2b97.jpg"],
      ["Chicken tenders (6)", 12.95, "", A+"images/item-0761c5e0-11ca-416f-9b1b-663320d899c8.jpg"],
      ["Cobb salad", 14.95, "Spring mix, blue cheese, egg, bacon, cherry tomatoes and avocado.", A+"items/5/item-600000038424159615_1747587875.jpg"],
      ["Caesar salad", 13.95, "", A+"items/2/item-600000038424159632_1774732296.png"],
      ["Clam chowder", 6.95, "", A+"items/3/item-600000038424229153_1774542000.jpg"],
      ["Chicken and dumplings", 6.95, "", A+"images/item-ae615bad-bda2-4de4-b762-bb507f351ef0.jpg"],
      ["Soup with half a sandwich", 10.95, "", A+"images/item-68bc7070-71c1-4417-8aaa-ac8f3046a8f2.jpg"],
      ["Strawberry fields salad", 12.95, "Strawberries, almonds, feta, red onion and dried cranberries.", ""], ["Greek salad", 12.95, "", ""]
    ]]
  ]
};
/* the hero stack, top plate first */
const STACK = [
  ["3 Pancakes", B+"5314afe3-c4ac-491c-9394-8c86d9b1a74b.jpg"],
  ["Waffle special", A+"images/item-491fe3c2-07f9-40cd-9896-6773ea862ae5.jpg"],
  ["Eggs Benedict", A+"images/item-0f255085-bd85-4e3f-a7e6-6758d3d607c2.jpg"],
  ["Stuffed French toast", A+"images/item-67bcde41-60be-4d09-a6be-1eb43f37ba82.jpg"],
  ["Shakshuka", A+"images/item-c03c7292-4d98-4338-a727-ede584fdbe5f.jpg"],
  ["Chicken & waffles", A+"items/3/item-600000058384512273_1789412378.jpg"]
];
/* catering, from their Toast catering menu */
const CATER = {
  buffet15: ["Breakfast buffet for 15", 190, "40 scrambled eggs, 20 petite pancakes, 12 quarter waffles, home fries, 15 toast, 30 sausage, 30 bacon and a bowl of fruit", A+"images/item-c4901f8c-1d1f-4f01-aea1-7aba1238109e.jpg"],
  buffet20: ["Breakfast buffet for 20", 240, "50 scrambled eggs, 30 petite pancakes, 16 quarter waffles, home fries, 20 toast, 40 sausage, 40 bacon and a bowl of fruit", A+"images/item-6586ff07-121b-4544-8cac-ea130be58ff8.jpg"],
  bed: ["Breakfast in bed tray, serves 6", 55, "10 petite pancakes, 10 scrambled eggs, 10 sausage, 10 bacon, waffles, fruit and home fries", A+"images/item-dbafc144-6fe2-4964-ab4d-48a69f233f88.jpg"],
  burrito: ["Burrito tray, serves 10", 55, "10 half burritos with home fries and salsa", A+"images/item-be2fb164-dd7d-4004-bbce-7ec11681d0d5.png"],
  waffle: ["Waffle tray, serves 10", 45, "16 quarter waffles with strawberries, syrup and butter", A+"images/item-8b9f52e8-7ceb-4665-ae4a-647be232d8f9.jpg"],
  bagels: ["Assorted bagels", "From $45", "", A+"images/item-98a9f680-e4c2-4b57-ad71-53471efb5d76.jpg"]
};
const OMELET = {price:13.95, photo:A+"images/item-00de29ab-dba1-49e3-841a-326fdf24d3b0.jpg",
  fill:["cheese","ham","bacon","sausage","hash","tomato","peppers","onions","mushrooms","spinach","broccoli"]};
const IMG = (k, w, sq) => `https://wsrv.nl/?url=d2s742iet3d3t1.cloudfront.net/${k}&w=${w}${sq ? `&h=${w}&fit=cover&a=attention` : ""}&q=78&output=webp&we`;
const ORIG = k => `https://d2s742iet3d3t1.cloudfront.net/${k}`;
return {LOC, HOURS, MENU, STACK, CATER, OMELET, IMG, ORIG, TZ:"America/New_York"};
})();
