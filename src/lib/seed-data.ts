export type SeedWallpaper = {
  title: string;
  category: string;
  imageUrl: string;
  description: string;
  gradient: string;
  emoji: string;
  likes: number;
  downloads: number;
  featured: boolean;
};

const px = (id: number, ext = "jpeg") =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.${ext}?auto=compress&cs=tinysrgb&dpr=2&h=900&w=700`;

export const CATEGORIES = [
  { name: "Hello Kitty", emoji: "🎀", desc: "Sweet kitty vibes" },
  { name: "Barbie", emoji: "💖", desc: "Cartoon dreamy glam" },
  { name: "Lip Gloss", emoji: "💄", desc: "Shiny & glossy" },
  { name: "Cute Cats", emoji: "🐱", desc: "Purr-fect cuties" },
  { name: "Cute Pandas", emoji: "🐼", desc: "Bamboo buddies" },
  { name: "Cute Puppies", emoji: "🐶", desc: "Woof woof cuties" },
  { name: "Cute Frogs", emoji: "🐸", desc: "Hop hop cuties" },
  { name: "Cute Hamsters", emoji: "🐹", desc: "Tiny fluffy friends" },
  { name: "Cute Bears", emoji: "🧸", desc: "Cuddly teddies" },
  { name: "Cute Ducklings", emoji: "🐥", desc: "Fluffy yellow friends" },
  { name: "Strawberry", emoji: "🍓", desc: "Berry sweet" },
  { name: "Pink Flowers", emoji: "🌸", desc: "Soft & bloomy" },
  { name: "Bows & Ribbons", emoji: "🎀", desc: "Coquette cuteness" },
  { name: "Bunny Love", emoji: "🐰", desc: "Hop into cute" },
  { name: "Pastel Dreams", emoji: "☁️", desc: "Dreamy skies" },
];

export const GRADIENTS = [
  "from-pink-300 via-rose-200 to-pink-100",
  "from-fuchsia-300 via-pink-200 to-rose-100",
  "from-rose-300 via-pink-200 to-amber-100",
  "from-pink-400 via-pink-200 to-purple-200",
  "from-purple-300 via-pink-200 to-pink-100",
  "from-amber-200 via-pink-200 to-rose-200",
];

export const EMOJIS = ["🎀", "💖", "🌸", "🐱", "🍓", "🐰", "✨", "💄", "🧁", "🦋", "🌷", "💕", "🐼", "🐶", "🐸", "🐹", "🧸", "🐥"];

export const SEED_WALLPAPERS: SeedWallpaper[] = [
  // Hello Kitty (8)
  { title: "Hello Kitty Sleepy", category: "Hello Kitty", imageUrl: px(17535340), description: "Four sleepy kittens on a soft pink blanket — pure Hello Kitty comfort.", gradient: GRADIENTS[0], emoji: "🎀", likes: 1240, downloads: 890, featured: true },
  { title: "Kitty in Pink Hat", category: "Hello Kitty", imageUrl: px(16371567), description: "A fluffy kitty in a pink hat looking at her toy. So kawaii!", gradient: GRADIENTS[1], emoji: "🎀", likes: 980, downloads: 720, featured: true },
  { title: "White Kitty on Pink", category: "Hello Kitty", imageUrl: px(18848694), description: "Soft white kitten on a pink blanket with the sweetest innocent look.", gradient: GRADIENTS[0], emoji: "💖", likes: 1105, downloads: 810, featured: true },
  { title: "Toy Kitty Dream", category: "Hello Kitty", imageUrl: px(4789910), description: "A tiny toy kitty resting on silky bedding — dreamy and cute.", gradient: GRADIENTS[2], emoji: "🌸", likes: 760, downloads: 540, featured: false },
  { title: "Tabby Kitty Pink", category: "Hello Kitty", imageUrl: px(37876894), description: "Fluffy tabby kitten on a pink backdrop. Hello Kitty energy!", gradient: GRADIENTS[3], emoji: "🐱", likes: 890, downloads: 610, featured: false },
  { title: "Kitty Blue Eyes", category: "Hello Kitty", imageUrl: px(16373694), description: "Fluffy kitten with striking blue eyes and playful curiosity.", gradient: GRADIENTS[4], emoji: "✨", likes: 1020, downloads: 700, featured: true },
  { title: "Three Kittens Hug", category: "Hello Kitty", imageUrl: px(1643456), description: "Three fluffy ragdoll kittens held gently — triple the cuteness.", gradient: GRADIENTS[0], emoji: "💕", likes: 1340, downloads: 950, featured: true },
  { title: "Kitty Cozy Bed", category: "Hello Kitty", imageUrl: px(39501036), description: "White kitten with heterochromia in a soft cozy cat bed.", gradient: GRADIENTS[5], emoji: "🎀", likes: 870, downloads: 580, featured: false },
  // Barbie — CARTOON (8) — cartoonish Barbie doll illustrations
  { title: "Cartoon Barbie Dreamhouse", category: "Barbie", imageUrl: "/images/barbie/barbie-1.jpg", description: "Cartoon Barbie doll in a sparkly pink dress in front of her pink dreamhouse with hearts and bows. Super kawaii cartoon!", gradient: GRADIENTS[1], emoji: "💖", likes: 1680, downloads: 1250, featured: true },
  { title: "Cartoon Barbie Pink Car", category: "Barbie", imageUrl: "/images/barbie/barbie-2.jpg", description: "Cartoon Barbie in pink sunglasses cruising in a pink convertible with hearts floating around. Vroom vroom cute!", gradient: GRADIENTS[0], emoji: "🚗", likes: 1520, downloads: 1100, featured: true },
  { title: "Cartoon Barbie Princess", category: "Barbie", imageUrl: "/images/barbie/barbie-3.jpg", description: "Cartoon Barbie princess in a fluffy pink ball gown and crown with a heart wand. Royal cuteness!", gradient: GRADIENTS[3], emoji: "👑", likes: 1450, downloads: 1050, featured: true },
  { title: "Cartoon Barbie Party", category: "Barbie", imageUrl: "/images/barbie/barbie-4.jpg", description: "Cartoon Barbie holding pink balloons at a birthday party with cake and confetti. Party ready!", gradient: GRADIENTS[5], emoji: "🎈", likes: 1380, downloads: 980, featured: true },
  { title: "Cartoon Barbie & Poodle", category: "Barbie", imageUrl: "/images/barbie/barbie-5.jpg", description: "Cartoon Barbie hugging her fluffy white poodle with a pink bow. Best friends forever!", gradient: GRADIENTS[2], emoji: "🐩", likes: 1290, downloads: 920, featured: false },
  { title: "Cartoon Barbie Shopping", category: "Barbie", imageUrl: "/images/barbie/barbie-6.jpg", description: "Cartoon Barbie in a pink shopping outfit with pink bags in her boutique. Fashion icon!", gradient: GRADIENTS[0], emoji: "🛍️", likes: 1180, downloads: 840, featured: false },
  { title: "Cartoon Barbie Castle", category: "Barbie", imageUrl: "/images/barbie/barbie-7.jpg", description: "Cartoon Barbie princess in front of a pink castle with rainbow and dreamy clouds. Fairytale vibes!", gradient: GRADIENTS[4], emoji: "🏰", likes: 1420, downloads: 1010, featured: true },
  { title: "Cartoon Barbie Heart Hands", category: "Barbie", imageUrl: "/images/barbie/barbie-8.jpg", description: "Cartoon Barbie winking and making heart hands on a pink heart background. So much love!", gradient: GRADIENTS[1], emoji: "💕", likes: 1350, downloads: 960, featured: false },
  // Lip Gloss (8)
  { title: "Lipstick Pattern", category: "Lip Gloss", imageUrl: px(7256149), description: "Pink lipsticks arranged in a modern pastel pattern. Glossy goals!", gradient: GRADIENTS[0], emoji: "💄", likes: 1180, downloads: 840, featured: true },
  { title: "Pink Lipstick Vanity", category: "Lip Gloss", imageUrl: px(1213558), description: "Elegant pink lipstick on a stylish vanity with reflections.", gradient: GRADIENTS[3], emoji: "✨", likes: 1050, downloads: 760, featured: true },
  { title: "Lipstick Shades", category: "Lip Gloss", imageUrl: px(7256145), description: "Lipsticks in various shades on a soft pink background.", gradient: GRADIENTS[1], emoji: "💋", likes: 960, downloads: 680, featured: false },
  { title: "Gloss Application", category: "Lip Gloss", imageUrl: px(6648494), description: "Getting lipstick applied — beauty ritual moment.", gradient: GRADIENTS[2], emoji: "💄", likes: 880, downloads: 610, featured: false },
  { title: "Pastel Lipsticks", category: "Lip Gloss", imageUrl: px(7256154), description: "Vertical pink lipsticks on pastel pink — aesthetic flat lay.", gradient: GRADIENTS[0], emoji: "🌸", likes: 990, downloads: 700, featured: true },
  { title: "Four Lipsticks", category: "Lip Gloss", imageUrl: px(1625037), description: "Four different shades lined up neatly. Pick your fave!", gradient: GRADIENTS[5], emoji: "💖", likes: 840, downloads: 580, featured: false },
  { title: "Colorful Lipsticks", category: "Lip Gloss", imageUrl: px(34321278), description: "Vibrant assortment of colorful lipsticks on white.", gradient: GRADIENTS[4], emoji: "🎨", likes: 720, downloads: 500, featured: false },
  { title: "Lip Pencil & Leaves", category: "Lip Gloss", imageUrl: px(7256137), description: "Lipsticks and lip pencil with leaves on pink — fresh glam.", gradient: GRADIENTS[0], emoji: "🍃", likes: 810, downloads: 560, featured: false },
  // Cute Cats (8)
  { title: "Sphynx Pink Portrait", category: "Cute Cats", imageUrl: px(4587969), description: "Sphynx cat portrait on pastel pink — unique and adorable.", gradient: GRADIENTS[4], emoji: "🐱", likes: 920, downloads: 640, featured: false },
  { title: "Held with Love", category: "Cute Cats", imageUrl: px(4588441), description: "Sphynx cat held in hands against soft pink. Pure love.", gradient: GRADIENTS[0], emoji: "💕", likes: 860, downloads: 590, featured: false },
  { title: "White Cat Sunlight", category: "Cute Cats", imageUrl: px(21821335), description: "Adorable white cat in soft sunlight grooming itself.", gradient: GRADIENTS[5], emoji: "☀️", likes: 790, downloads: 530, featured: false },
  { title: "Calico Cozy", category: "Cute Cats", imageUrl: px(36605544), description: "Cute calico cat relaxing on a soft comfortable bed.", gradient: GRADIENTS[2], emoji: "🐾", likes: 830, downloads: 570, featured: false },
  { title: "Curious Kitten", category: "Cute Cats", imageUrl: px(19233528), description: "White kitten with a curious expression sitting indoors.", gradient: GRADIENTS[1], emoji: "👀", likes: 1010, downloads: 690, featured: true },
  { title: "Peeking Kitty", category: "Cute Cats", imageUrl: px(28144102), description: "White cat peeking around the corner — playful and cute.", gradient: GRADIENTS[0], emoji: "🙈", likes: 760, downloads: 510, featured: false },
  { title: "Ragdoll Held", category: "Cute Cats", imageUrl: px(14820983), description: "Fluffy Ragdoll kitten held outdoors with cute expressions.", gradient: GRADIENTS[3], emoji: "💖", likes: 880, downloads: 600, featured: false },
  { title: "Kitten Outdoors", category: "Cute Cats", imageUrl: px(35912470), description: "White kitten with blue eyes lounging outdoors in sunshine.", gradient: GRADIENTS[5], emoji: "🌼", likes: 700, downloads: 480, featured: false },
  // Cute Pandas (8) — NEW
  { title: "Panda Cubs Play", category: "Cute Pandas", imageUrl: px(37097236), description: "Two adorable giant panda cubs playing outdoors. Double the cuteness!", gradient: GRADIENTS[0], emoji: "🐼", likes: 1320, downloads: 940, featured: true },
  { title: "Panda on Rock", category: "Cute Pandas", imageUrl: px(13565352), description: "Young panda cub playfully climbing on rocky terrain.", gradient: GRADIENTS[5], emoji: "🪨", likes: 980, downloads: 680, featured: false },
  { title: "Panda Cubs on Log", category: "Cute Pandas", imageUrl: px(29981578), description: "Two playful panda cubs on a log surrounded by autumn leaves.", gradient: GRADIENTS[2], emoji: "🍂", likes: 1100, downloads: 780, featured: true },
  { title: "Panda & Cub Play", category: "Cute Pandas", imageUrl: px(1661535), description: "Adorable pandas playing outdoors — wildlife charm at its cutest.", gradient: GRADIENTS[1], emoji: "💖", likes: 1050, downloads: 740, featured: false },
  { title: "Baby Panda Exploring", category: "Cute Pandas", imageUrl: px(37097235), description: "Baby panda exploring while mama watches from a wooden platform.", gradient: GRADIENTS[0], emoji: "👀", likes: 1150, downloads: 810, featured: true },
  { title: "Pandas Climbing Logs", category: "Cute Pandas", imageUrl: px(29981576), description: "Two playful baby pandas climbing on logs in lush greenery.", gradient: GRADIENTS[4], emoji: "🌿", likes: 990, downloads: 690, featured: false },
  { title: "Panda Cub Tree Climb", category: "Cute Pandas", imageUrl: px(29981543), description: "Panda cub climbing a small tree with autumn leaves.", gradient: GRADIENTS[3], emoji: "🌳", likes: 920, downloads: 640, featured: false },
  { title: "Panda Bamboo Munch", category: "Cute Pandas", imageUrl: px(37698939), description: "Playful giant panda munching on bamboo near a tree. Nom nom!", gradient: GRADIENTS[5], emoji: "🎋", likes: 1080, downloads: 760, featured: false },
  // Cute Puppies (8) — NEW
  { title: "Labrador Puppy Collar", category: "Cute Puppies", imageUrl: px(32349608), description: "Cute Labrador puppy wearing a vibrant collar. Those eyes!", gradient: GRADIENTS[0], emoji: "🐶", likes: 1180, downloads: 840, featured: true },
  { title: "Poodle Puppy Pink", category: "Cute Puppies", imageUrl: px(3299908), description: "Toy poodle puppy on a vibrant pink backdrop with fluffy fur.", gradient: GRADIENTS[1], emoji: "💖", likes: 1240, downloads: 880, featured: true },
  { title: "Frenchie on Pink", category: "Cute Puppies", imageUrl: px(4587962), description: "French Bulldog puppy sitting against a pink backdrop. So cute!", gradient: GRADIENTS[0], emoji: "🐾", likes: 1120, downloads: 790, featured: true },
  { title: "Pomeranian Pink Sweater", category: "Cute Puppies", imageUrl: px(7615532), description: "Adorable Pomeranian in a pink sweater sitting indoors.", gradient: GRADIENTS[2], emoji: "🧶", likes: 1020, downloads: 720, featured: false },
  { title: "Pomeranian Pink Tail", category: "Cute Puppies", imageUrl: px(34531296), description: "Fluffy white Pomeranian with a pink-tinted tail in sunlight.", gradient: GRADIENTS[3], emoji: "✨", likes: 960, downloads: 670, featured: false },
  { title: "Puppy Pink Collar Grass", category: "Cute Puppies", imageUrl: px(37165508), description: "Adorable puppy with a pink collar sitting on green grass.", gradient: GRADIENTS[5], emoji: "🌼", likes: 880, downloads: 610, featured: false },
  { title: "Chihuahua Pink Studio", category: "Cute Puppies", imageUrl: px(4588427), description: "Cute Chihuahua posing on a stool against pastel pink.", gradient: GRADIENTS[1], emoji: "🎀", likes: 940, downloads: 650, featured: false },
  { title: "Poodle Pink Hearts", category: "Cute Puppies", imageUrl: px(31978616), description: "Brown toy poodle in front of pink heart screens. Love it!", gradient: GRADIENTS[0], emoji: "💕", likes: 1060, downloads: 750, featured: true },
  // Cute Frogs (8) — NEW
  { title: "Frog on Leaf", category: "Cute Frogs", imageUrl: px(36181249), description: "Vibrant green tree frog sitting on a lush leaf. Macro cuteness!", gradient: GRADIENTS[5], emoji: "🐸", likes: 1020, downloads: 720, featured: true },
  { title: "Frog Peeking Leaves", category: "Cute Frogs", imageUrl: px(36181248), description: "Green tree frog peering through vibrant green leaves.", gradient: GRADIENTS[0], emoji: "🍃", likes: 940, downloads: 650, featured: false },
  { title: "Frog in Foliage", category: "Cute Frogs", imageUrl: px(36181247), description: "Charming green tree frog peeking through lush foliage.", gradient: GRADIENTS[4], emoji: "🌿", likes: 880, downloads: 610, featured: false },
  { title: "Frog Flower Head", category: "Cute Frogs", imageUrl: px(39569325), description: "Charming frog with a flower on its head resting in a hand. So sweet!", gradient: GRADIENTS[1], emoji: "🌸", likes: 1180, downloads: 840, featured: true },
  { title: "Frog Night Branch", category: "Cute Frogs", imageUrl: px(36020692), description: "Vivid green tree frog perched on a branch at night.", gradient: GRADIENTS[3], emoji: "🌙", likes: 820, downloads: 570, featured: false },
  { title: "Frog on Yellow Petal", category: "Cute Frogs", imageUrl: px(7433669), description: "Adorable frog sitting on a vibrant yellow petal. Pop of color!", gradient: GRADIENTS[2], emoji: "🌼", likes: 1100, downloads: 780, featured: true },
  { title: "Frog Natural Light", category: "Cute Frogs", imageUrl: px(41040397), description: "Detailed close-up of a green frog with distinctive markings.", gradient: GRADIENTS[0], emoji: "✨", likes: 860, downloads: 590, featured: false },
  { title: "Frog White Surface", category: "Cute Frogs", imageUrl: px(38744659), description: "Vibrant green tree frog resting on a smooth white surface.", gradient: GRADIENTS[5], emoji: "🤍", likes: 790, downloads: 540, featured: false },
  // Cute Hamsters (8) — NEW
  { title: "Hamster on Couch", category: "Cute Hamsters", imageUrl: px(38234776), description: "Adorable hamster nestled on a couch with fluffy fur and curious eyes.", gradient: GRADIENTS[0], emoji: "🐹", likes: 1120, downloads: 800, featured: true },
  { title: "Hamster Mini Cake House", category: "Cute Hamsters", imageUrl: px(33914109), description: "Syrian hamster on a wooden house with a miniature cake. Tiny party!", gradient: GRADIENTS[1], emoji: "🎂", likes: 1040, downloads: 740, featured: true },
  { title: "Hamster Pups in Hands", category: "Cute Hamsters", imageUrl: px(5241293), description: "Cute innocent hamster pups held gently in hands.", gradient: GRADIENTS[2], emoji: "🤲", likes: 960, downloads: 670, featured: false },
  { title: "White Hamster Wood", category: "Cute Hamsters", imageUrl: px(10884423), description: "Adorable white hamster sitting on a wooden surface.", gradient: GRADIENTS[5], emoji: "🤍", likes: 880, downloads: 610, featured: false },
  { title: "Hamster Pink Nails", category: "Cute Hamsters", imageUrl: px(325490), description: "Adorable hamster cradled in hands with pink manicured nails. Tender!", gradient: GRADIENTS[0], emoji: "💅", likes: 1020, downloads: 720, featured: true },
  { title: "Hamster Studio Pose", category: "Cute Hamsters", imageUrl: px(28749492), description: "Cute white Syrian hamster posing in a studio setting.", gradient: GRADIENTS[4], emoji: "📸", likes: 840, downloads: 580, featured: false },
  { title: "Hamster Nibbling", category: "Cute Hamsters", imageUrl: px(4052861), description: "Cute white hamster nibbling food on soft fabric.", gradient: GRADIENTS[3], emoji: "🌾", likes: 900, downloads: 630, featured: false },
  { title: "Hamster Pink Cup", category: "Cute Hamsters", imageUrl: px(37717436), description: "Roborovski hamster in a glass cup on a pink background. Pink perfection!", gradient: GRADIENTS[1], emoji: "💖", likes: 1180, downloads: 840, featured: true },
  // Cute Bears (8) — NEW
  { title: "Teddy Pink Rose Satin", category: "Cute Bears", imageUrl: px(35302416), description: "Plush bear toy with a pink rose on luxurious pink satin. Love theme!", gradient: GRADIENTS[0], emoji: "🧸", likes: 1150, downloads: 820, featured: true },
  { title: "Teddy Pink Blanket", category: "Cute Bears", imageUrl: px(4887104), description: "Textured pink blanket with a cute plush toy bear. Cozy vibes.", gradient: GRADIENTS[1], emoji: "💖", likes: 980, downloads: 690, featured: false },
  { title: "Pink Teddy Cushions", category: "Cute Bears", imageUrl: px(4887107), description: "Soft pink teddy bear next to plush cushions. Warm and cozy.", gradient: GRADIENTS[2], emoji: "🛋️", likes: 920, downloads: 640, featured: false },
  { title: "Teddy Pink Couch Balloon", category: "Cute Bears", imageUrl: px(40989674), description: "Cozy teddy bear on a pink couch with a yellow balloon.", gradient: GRADIENTS[3], emoji: "🎈", likes: 1040, downloads: 730, featured: true },
  { title: "Teddy & Lamb Bed", category: "Cute Bears", imageUrl: px(4887162), description: "Two cute pink stuffed toys — lamb and teddy bear on a bed.", gradient: GRADIENTS[0], emoji: "🐑", likes: 960, downloads: 670, featured: false },
  { title: "Teddy in Backpack", category: "Cute Bears", imageUrl: px(4887244), description: "Pink teddy bear peeking out of a purple backpack with unicorn decor.", gradient: GRADIENTS[4], emoji: "🎒", likes: 1080, downloads: 760, featured: true },
  { title: "Koala on Branch", category: "Cute Bears", imageUrl: px(39490468), description: "Adorable koala on a tree branch with fluffy fur and attentive gaze.", gradient: GRADIENTS[5], emoji: "🐨", likes: 1120, downloads: 790, featured: true },
  { title: "Penguin & Teddy Friends", category: "Cute Bears", imageUrl: px(38289910), description: "Cute plush penguin surrounded by soft teddy bears in sweaters.", gradient: GRADIENTS[1], emoji: "🐧", likes: 1000, downloads: 700, featured: false },
  // Cute Ducklings (8) — NEW
  { title: "Yellow Duckling Soil", category: "Cute Ducklings", imageUrl: px(162140), description: "Cute yellow duckling on earthy ground — innocence and beauty.", gradient: GRADIENTS[2], emoji: "🐥", likes: 1020, downloads: 720, featured: true },
  { title: "Chick & Duckling Nest", category: "Cute Ducklings", imageUrl: px(34032439), description: "Cute chick and duckling resting in a straw nest. New life!", gradient: GRADIENTS[0], emoji: "🐣", likes: 980, downloads: 690, featured: false },
  { title: "Duckling Pink Flowers", category: "Cute Ducklings", imageUrl: px(31906819), description: "Duckling resting on a soft towel with pink flowers. Spring cuteness!", gradient: GRADIENTS[1], emoji: "🌸", likes: 1180, downloads: 840, featured: true },
  { title: "Chick Duckling Basket", category: "Cute Ducklings", imageUrl: px(34032445), description: "Baby chick and duckling in a straw basket. Springtime charm!", gradient: GRADIENTS[5], emoji: "🧺", likes: 940, downloads: 650, featured: false },
  { title: "Three Ducklings Lawn", category: "Cute Ducklings", imageUrl: px(13544475), description: "Three fluffy yellow ducklings exploring a sunlit green lawn.", gradient: GRADIENTS[4], emoji: "🌿", likes: 1060, downloads: 750, featured: true },
  { title: "Two Ducklings Outdoors", category: "Cute Ducklings", imageUrl: px(13544401), description: "Two fluffy ducklings in a vibrant outdoor setting.", gradient: GRADIENTS[3], emoji: "☀️", likes: 900, downloads: 620, featured: false },
  { title: "Duckling Sunny Grass", category: "Cute Ducklings", imageUrl: px(31342947), description: "Yellow duckling standing on grass in sunny spring weather.", gradient: GRADIENTS[0], emoji: "🌼", likes: 960, downloads: 670, featured: false },
  { title: "Duckling Pond Swim", category: "Cute Ducklings", imageUrl: px(13543989), description: "Fluffy yellow duckling swimming in a calm pond.", gradient: GRADIENTS[1], emoji: "💧", likes: 1040, downloads: 730, featured: true },
  // Strawberry (8)
  { title: "Bunny Cake Party", category: "Strawberry", imageUrl: px(41298783), description: "Pink bunny cake with matching cupcakes — birthday perfection.", gradient: GRADIENTS[0], emoji: "🍓", likes: 1120, downloads: 800, featured: true },
  { title: "Strawberry Summer Cake", category: "Strawberry", imageUrl: px(38330448), description: "Pink cake with strawberry decor and fresh strawberries.", gradient: GRADIENTS[1], emoji: "🍰", likes: 1040, downloads: 740, featured: true },
  { title: "Strawberry Candle Cake", category: "Strawberry", imageUrl: px(35174350), description: "Cake topped with strawberries and a single cute candle.", gradient: GRADIENTS[2], emoji: "🎂", likes: 950, downloads: 660, featured: false },
  { title: "Strawberry Shaved Ice", category: "Strawberry", imageUrl: px(36783994), description: "Mouthwatering strawberry shaved ice in a cozy cafe.", gradient: GRADIENTS[0], emoji: "🍧", likes: 880, downloads: 620, featured: false },
  { title: "Strawberry Ice Cream", category: "Strawberry", imageUrl: px(9227973), description: "Ice cream in playful cups with fresh strawberries on pink.", gradient: GRADIENTS[3], emoji: "🍦", likes: 1020, downloads: 710, featured: true },
  { title: "Chocolate Strawberries", category: "Strawberry", imageUrl: px(9410226), description: "Chocolate-coated strawberries next to a retro camera.", gradient: GRADIENTS[5], emoji: "🍫", likes: 790, downloads: 540, featured: false },
  { title: "Berry Cream Cake", category: "Strawberry", imageUrl: px(37661106), description: "Pink cream cake with strawberries, raspberries and flowers.", gradient: GRADIENTS[1], emoji: "🧁", likes: 930, downloads: 650, featured: false },
  { title: "Strawberry Smoothie", category: "Strawberry", imageUrl: px(15126557), description: "Strawberry smoothie on a wooden tray — fresh and pink.", gradient: GRADIENTS[0], emoji: "🥤", likes: 680, downloads: 460, featured: false },
  // Pink Flowers (8)
  { title: "Pink Boots Roses", category: "Pink Flowers", imageUrl: px(31030530), description: "Pink boots filled with pink roses in sunlight — so aesthetic.", gradient: GRADIENTS[0], emoji: "🌸", likes: 1080, downloads: 770, featured: true },
  { title: "Flowers in Water", category: "Pink Flowers", imageUrl: px(25186506), description: "Vivid pink flowers floating on water in a glass bowl.", gradient: GRADIENTS[4], emoji: "🌷", likes: 920, downloads: 640, featured: false },
  { title: "Rose Swing", category: "Pink Flowers", imageUrl: px(41359977), description: "Woman in swing chair surrounded by blossoming flowers.", gradient: GRADIENTS[1], emoji: "🌹", likes: 860, downloads: 590, featured: false },
  { title: "Pink Roses Close", category: "Pink Flowers", imageUrl: px(18353262), description: "Delicate pink roses in soft elegant close-up.", gradient: GRADIENTS[0], emoji: "🌸", likes: 980, downloads: 680, featured: true },
  { title: "Pastel Meringues", category: "Pink Flowers", imageUrl: px(40835782), description: "Pastel meringues displayed with fresh pink flowers.", gradient: GRADIENTS[5], emoji: "🧁", likes: 840, downloads: 580, featured: false },
  { title: "Polaroid Vase", category: "Pink Flowers", imageUrl: px(7328537), description: "Pink polaroid camera as a vase for vivid pink flowers.", gradient: GRADIENTS[2], emoji: "📸", likes: 890, downloads: 610, featured: false },
  { title: "Pink Asters Bloom", category: "Pink Flowers", imageUrl: px(39665128), description: "Beautiful cluster of pink asters in full bloom.", gradient: GRADIENTS[3], emoji: "🌼", likes: 760, downloads: 520, featured: false },
  { title: "Dewdrop Dahlias", category: "Pink Flowers", imageUrl: px(13888299), description: "Pink dahlias with dewdrops — fresh garden beauty.", gradient: GRADIENTS[1], emoji: "💧", likes: 810, downloads: 550, featured: false },
  // Bows & Ribbons (8)
  { title: "Gift Wrapping Pink", category: "Bows & Ribbons", imageUrl: px(7123123), description: "Pink and white gift wrapping supplies on pastel background.", gradient: GRADIENTS[0], emoji: "🎁", likes: 960, downloads: 670, featured: true },
  { title: "Perfume Ribbon", category: "Bows & Ribbons", imageUrl: px(36910564), description: "Perfume bottle adorned with pink flowers and ribbon.", gradient: GRADIENTS[1], emoji: "🌸", likes: 880, downloads: 610, featured: false },
  { title: "Crystal Perfume", category: "Bows & Ribbons", imageUrl: px(36910560), description: "Glass perfume bottle with pink ribbon and flowers.", gradient: GRADIENTS[4], emoji: "✨", likes: 820, downloads: 560, featured: false },
  { title: "Big Bow Dress", category: "Bows & Ribbons", imageUrl: px(27487670), description: "Pink dress with a large bow — coquette fashion moment.", gradient: GRADIENTS[0], emoji: "🎀", likes: 1040, downloads: 730, featured: true },
  { title: "Pink Heart Craft", category: "Bows & Ribbons", imageUrl: px(7123092), description: "Pastel pink crafting supplies for celebrations and parties.", gradient: GRADIENTS[2], emoji: "💖", likes: 720, downloads: 490, featured: false },
  { title: "Heart Paper Cut", category: "Bows & Ribbons", imageUrl: px(7123094), description: "Pastel pink flat lay with craft supplies and heart cut-outs.", gradient: GRADIENTS[5], emoji: "✂️", likes: 680, downloads: 460, featured: false },
  { title: "Vintage Pink Car", category: "Bows & Ribbons", imageUrl: px(31818266), description: "Pink heart-patterned bow on a vintage car steering wheel.", gradient: GRADIENTS[3], emoji: "🚗", likes: 790, downloads: 540, featured: false },
  { title: "Floral Gift Box", category: "Bows & Ribbons", imageUrl: px(23784969), description: "Gift box with floral wrapping and pink ribbon.", gradient: GRADIENTS[1], emoji: "🎁", likes: 850, downloads: 590, featured: false },
  // Bunny Love (8)
  { title: "Bunny Figurines", category: "Bunny Love", imageUrl: px(7067259), description: "Two pastel ceramic bunny figurines on pink — Easter cute.", gradient: GRADIENTS[0], emoji: "🐰", likes: 920, downloads: 640, featured: false },
  { title: "Bunny Cookie Pink", category: "Bunny Love", imageUrl: px(7067198), description: "Bunny-shaped cookie with ribbon on pink backdrop.", gradient: GRADIENTS[1], emoji: "🍪", likes: 860, downloads: 590, featured: false },
  { title: "Bunny & Egg", category: "Bunny Love", imageUrl: px(7067197), description: "Pink bunny figurine and white egg on soft beige cloth.", gradient: GRADIENTS[5], emoji: "🥚", likes: 780, downloads: 530, featured: false },
  { title: "Bunny Illustration", category: "Bunny Love", imageUrl: px(20704974), description: "Playful bunny illustration with large ears on vivid pink.", gradient: GRADIENTS[0], emoji: "🐇", likes: 1010, downloads: 700, featured: true },
  { title: "Bunny Party Hat", category: "Bunny Love", imageUrl: px(4588074), description: "White bunny in party hat surrounded by confetti on pink.", gradient: GRADIENTS[2], emoji: "🎉", likes: 1120, downloads: 790, featured: true },
  { title: "Bunny Ice Cream Hat", category: "Bunny Love", imageUrl: px(4588424), description: "Rabbit wearing an ice cream cone hat with gold confetti.", gradient: GRADIENTS[3], emoji: "🍦", likes: 1080, downloads: 760, featured: true },
  { title: "Plush Bunny Head", category: "Bunny Love", imageUrl: px(39996334), description: "Woman holding a plush bunny over her head — playful portrait.", gradient: GRADIENTS[4], emoji: "🧸", likes: 840, downloads: 580, featured: false },
  { title: "Bunny Plate Pink", category: "Bunny Love", imageUrl: px(7067262), description: "Ceramic bunny figurine beside a plate on pink background.", gradient: GRADIENTS[1], emoji: "🐰", likes: 700, downloads: 480, featured: false },
  // Pastel Dreams (8)
  { title: "Pastel Sky Evening", category: "Pastel Dreams", imageUrl: px(614115), description: "Gentle pastel sky with soft clouds on a tranquil evening.", gradient: GRADIENTS[4], emoji: "☁️", likes: 940, downloads: 650, featured: false },
  { title: "Pink Sunset Clouds", category: "Pastel Dreams", imageUrl: px(15113217), description: "Vibrant pink and orange clouds at sunset — dreamy sky.", gradient: GRADIENTS[0], emoji: "🌇", likes: 1020, downloads: 720, featured: true },
  { title: "Pink Blue Sky", category: "Pastel Dreams", imageUrl: px(2470655), description: "Vibrant pink and blue sky with soft clouds in Berlin.", gradient: GRADIENTS[1], emoji: "💙", likes: 880, downloads: 610, featured: false },
  { title: "Pink Clouds Blue Sky", category: "Pastel Dreams", imageUrl: px(5312872), description: "Gentle pink clouds floating in tranquil blue sky.", gradient: GRADIENTS[5], emoji: "☁️", likes: 820, downloads: 560, featured: false },
  { title: "Pink Sky Clouds", category: "Pastel Dreams", imageUrl: px(9499494), description: "Serene evening sky with pastel pink clouds.", gradient: GRADIENTS[0], emoji: "🌸", likes: 900, downloads: 630, featured: false },
  { title: "Purple Pink Sunset", category: "Pastel Dreams", imageUrl: px(20257729), description: "Pastel clouds in pink and purple sunset sky.", gradient: GRADIENTS[3], emoji: "💜", likes: 960, downloads: 670, featured: true },
  { title: "Moon Pink Sky", category: "Pastel Dreams", imageUrl: px(13480177), description: "Pink and purple evening sky with crescent moon.", gradient: GRADIENTS[4], emoji: "🌙", likes: 1040, downloads: 730, featured: true },
  { title: "Pink Cloud Background", category: "Pastel Dreams", imageUrl: px(1831234), description: "Soft pastel pink cloud background — perfect for aesthetics.", gradient: GRADIENTS[0], emoji: "✨", likes: 1100, downloads: 780, featured: true },
];

export const PRESET_IMAGES = SEED_WALLPAPERS.map((w) => w.imageUrl);
