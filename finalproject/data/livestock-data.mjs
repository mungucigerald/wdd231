// Data for the Small livestock & Resources page
export const GOALS = [
    { id: 'eggs', label: 'Eggs' },
    { id: 'meat', label: 'Meat' },
    { id: 'milk', label: 'Milk' },
    { id: 'manure', label: 'Garden manure' }
];

export const ANIMALS = [
    {
        id: 'chickens', name: 'Chickens', level: 'Starter', gives: ['eggs', 'meat', 'manure'], cost: 'Medium', time: '10 to 15 minutes a day',
        space: 'About 0.3 to 0.4 m² of coop with enough space for each bird', tagline: 'Easiest first animal.',
        housing: ['A dry ventilated coop with perches and nest boxes', 'A predator proof lock and wire mesh'],
        feed: ['Kitchen scraps, garden greens and grain', 'Clean water daily'],
        care: ['Collect eggs daily', 'Refresh beddings and add the used beddings to the compost.', 'Observe for bright eyes and clean feathers. Consult a local vet if otherwise '],
        mistakes: 'Gaps predators can use, overcrowding, limited feed and water.'
    },
    {
        id: 'ducks', name: 'Ducks', level: 'Starter', gives: ['eggs', 'meat', 'manure'], cost: 'Medium', time: '15 minutes a day',
        space: 'A shelter with some roam space', tagline: 'Great slug and insect eaters.',
        housing: ['Simple raised shelter with dry bedding', 'A fenced roaming area with a shallow water tub'],
        feed: ['Greens, scraps and grain. Wet feeds are easier to swallow', 'Plenty of clean water'],
        care: ['Often change the water in the tub', 'Keep raom area drained to control mud.'],
        mistakes: 'Limited water, muddy roam area, limited protection from predators.'
    },
    {
        id: 'rabbits', name: 'Rabits', level: 'Starter', gives: ['meat', 'manure'], cost: 'Low to medium', time: '15 minutes a day',
        space: 'Raised hutches about 1 m² each ', tagline: 'Quiet , as the manure goes straight onto the beds.',
        housing: ['A raised hutch with a solid roof and mesh floor', 'Shade and proper airflow', 'Protection from rain and heat'],
        feed: ['Fresh greens and some grain', 'Clean water daily'],
        care: ['CLean droppings daily', 'Check teeth, ears and feet regularly'],
        mistakes: 'Wet or hot hutches, sudden feed changes, damp bedding.'
    },
    {
        id: 'goats', name: 'Goats', level: 'Step up', gives: ['milk', 'meat', 'manure'], cost: 'High', time: 'More than 30 minutes a day',
        space: 'A fenced area and a raised, dry shelter', tagline: 'Highly rewarding with more requirements.',
        housing: ['A raised shelter, dry and draught free', 'Strong fencing as goats can climb and eat crops'],
        feed: ['Fresh fodder (cut grass, leaves and other plants) provided daily', 'Clean water daily'],
        care: ['Keep atleast two since goats are social', 'Deworm and vaccinate with your local vet', 'Clean the shelter weekly and compost manure'],
        mistakes: 'Underestimating the fooder needs, week fencing, no contact with vet, keeping a single goat.'
    }
];

export const KITS =[
    {
        id: 'crops', name: 'Crop growing kit', on: true, items: [
            { id: 'c1', name: 'Seeds or seedlings', tip: 'Swap with neighbors, or save your own seeds', qty: 1, price: 10000 },
            { id: 'c2', name: 'Sacks or buckets', tip: 'Reuse food-safe sacks and buckets', qty: 5, price: 3000 },
            { id: 'c3', name: 'Soil and compost', tip: 'Make your own compost', qty: 1, price: 20000 },
            { id: 'c4', name: 'Hand hoe (jembe)', tip: 'Secondhand or shared', qty: 1, price: 15000 },
            { id: 'c5', name: 'Watering can', tip: 'A jerrycan with holes in the cap', qty: 1, price: 12000 },
            { id: 'c6', name: 'Mulch (dry grass, leaves)', tip: 'Free', qty: 1, price: 0 }
        ]
    },
    {
        id: 'chickens', name: 'Chicken kit', on: false, items: [
            { id: 'h1', name: 'Coop and run materials', tip: 'Reclaimed timber, pallets, wire mesh', qty: 1, price: 250000 },
            { id: 'h2', name: 'Local hens', tip: 'Buy from a local keeper. Price per bird', qty: 3, price: 30000 },
            { id: 'h3', name: 'Feeder and drinker', tip: 'A raised container with a lid', qty: 2, price: 7500 },
            { id: 'h4', name: 'Feed for the first month', tip: 'Mix with kitchen scraps and greens', qty: 1, price: 40000 },
            { id: 'h5', name: 'Bedding', tip: 'Dry leaves, straw or shavings', qty: 1, price: 10000 },
            { id: 'h6', name: 'Nest boxes', tip: 'Wooden crates', qty: 2, price: 5000 },
            { id: 'h7', name: 'Predator-proof latch and wire', tip: 'Secure latches, buried mesh', qty: 1, price: 20000 }
        ]
    },
    {
        id: 'rabbits', name: 'Rabbit kit', on: false, items: [
            { id: 'r1', name: 'Raised hutch', tip: 'Reclaimed timber and mesh', qty: 1, price: 120000 },
            { id: 'r2', name: 'Rabbits', tip: 'Buy from a local keeper. Price per rabbit', qty: 3, price: 40000 },
            { id: 'r3', name: 'Feeder and drinker', tip: 'Heavy containers that cannot tip', qty: 2, price: 7500 },
            { id: 'r4', name: 'Hay and greens for the first month', tip: 'Grow some yourself', qty: 1, price: 20000 },
            { id: 'r5', name: 'Bedding', tip: 'Dry grass or straw', qty: 1, price: 8000 }
        ]
    }
];