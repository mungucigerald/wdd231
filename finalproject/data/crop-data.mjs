export const CROPS = [
    { id: 'kale', name: 'Kale', local: 'Sukuma wiki', sun: 'Full to part', harvest: '6 to 8 weeks, then keep picking' },
    { id: 'amaranth', name: 'Amaranth', local: 'Dodo, mchicha', sun: 'Full to part', harvest: '3 to 5 weeks' },
    { id: 'spinach', name: 'Spinach', local: 'Spinachi', sun: 'Part', harvest: '5 to 7 weeks' },
    { id: 'nightshade', name: 'African nightshade', local: 'Managu', sun: 'Full to part', harvest: '4 to 6 weeks' },
    { id: 'tomato', name: 'Tomato', local: 'Nyanya', sun: 'Full', harvest: '9 to 13 weeks from transplanting' },
    { id: 'onion', name: 'Spring onions', local: 'Vitungu', sun: 'Full', harvest: '8 to 10 weeks' },
    { id: 'beans', name: 'Beans', local: 'Mahragwe', sun: 'Full', harvest: '7 to 9 weeks' },
    { id: 'herbs', name: 'Coriander and herbs', local: '', sun: 'Part to full', harvest: '3 to 6 weeks' },
    { id: 'cabbage', name: 'Cabbage', local: 'Kabejji', sun: 'Full', harvest: '10 to 14 weeks from transplanting' },
    { id: 'okra', name: 'Okra', local: 'Bamia', sun: 'Full', harvest: '8 to 10 weeks' }
];

export const TECHNIQUES = [
    {
        id: 'containers', name: 'Containers and buckets', tagline: 'A small. portable garden that works on concrete.', cost: 'Very low', effort: 'Low', time: 'About 1 hour', best: 'Patios, balconies, poor soil',
        needs: ['Buckets, basins, tins or crate (food-safe, never use any that ever held chemicals)', 'A drill/nail for drainage hoes', 'Soil mix: about equal parts of garden soil, compost and sand or rice hulls', 'Mulch the soil'],
        steps: ['Choose the size: greens need about 15cm - 20cm of soil, tomatoes need 20liters or more.', 'Make 4 to 6 drainage holes at the base.', 'Fill with the soil mix, leaving 3cm below the rim.', 'Plant at the depth on the seed packet.', 'Water until it runs from the bottom, then add a thin mulch.', 'Check daily: if the top 2 to 3cm is dry , water.'],
        mistakes: 'No drainage holes, very small containers, too much shade, forgetting to water especially in the dry season.',
        crops: ['kale', 'spinach', 'amaranth', 'nightshade', 'tomato', 'onion', 'herbs', 'okra']
    },
    {
        id: 'sack-gardens', name: 'Sack gardens', tagline: 'Many plants in about a square metre', cost: 'Very low', effort: 'Low', time: 'About 2 hours', best: 'Tiny spaces, hard ground',
        needs: ['A strong sack(grain or charcoal sack)', 'Stones, a tin, pipe or mesh tube for a central column', 'Soil mix with planty of compost', 'Seedlings and a small knife'],
        steps: ['Pick a sunny spot first, because the filled sack is heavy.', 'Make a central column and fill it with stones so water reaches the middle.','Fill soil mix around the column un layers, pressing lightly.', 'Cut small slis about 5 cm long around the sides.', 'Plant the seedlings through the slits and on top.', 'Water through the column.'],
        mistakes: 'No central column(middle stays dry), Too many slits, too big a sack to move, over compact with heavy soil',
        crops: ['kale', 'spinach', 'amaranth','onion', 'herbs', 'tomato']
    },
    {
        id: 'vertical', name: 'Vertical growing', tagline: 'Grow upward when the floor space is limited', cost: 'Low', effort: 'Low', time: 'About 2 hours', best: 'Walls, fences, climbing crops',
        needs: ['Sticks, bamboo or a pallet, and a string or wire', 'Pot, tins , crates for the base', 'Compost rich soil', 'Seeds or seedlings'],
        steps: ['Set a trellis of sticks and a string, or lean a pallet against a sunny wall.', 'Plant climbers at the base, and shade tolerant crops in lower pots.','Tie stems loosely as they grow.', 'Make sure every single pot drains.','Water the base and check top pots making sure they are draining.'],
        mistakes: 'Weak support that fall in the wind, tying stems too tightly, placing light hungry crops in the shadiest areas',
        crops: ['beans', 'tomato', 'herbs', 'spinach']
    },
    {
        id: 'raised-beds', name: 'Raised Beds', tagline: 'A framed box of good soil above ground', cost: 'Medium', effort: 'Medium', time: 'A weekend', best: 'Hard or poorly draining soil',
        needs: ['Bricks', 'stones', 'blocks or untreateds boards for the frame', 'Tarp or dry grass for the base', 'Soil and compost in roughly equal parts', 'A hand hoe, a fork and mulch'],
        steps: ['Choose a flat, sunny spot with nearby water.', 'Keep the bed less than 1.2meters wide for easy access to the middle.','Build the frame of 25 to 30 cm high.','Line the base with the tarp to prevent weeds.', 'Fill with soil and compost, and top up as it settles.','Water, plant and mulch.'],
        mistakes: 'A bed too wide to reach accross/center, chemically treated wood, filling with plain soil only, never topping up the soil.',
        crops: ['kale', 'cabbage', 'onion', 'beans', 'amaranth', 'nightshade', 'spinach', 'tomato', 'herbs', 'okra']
    },
    {
        id: 'in-ground', name: 'Improved Ground', tagline: 'The most room for the least money.', cost: 'Low', effort: 'Medium', time: 'Half a day of preparation', best: 'Good soil and plenty of space',
        needs: ['A hand hoe', 'Compost manure', 'Mulch', 'Seeds'],
        steps: ['Clear any existing weeds, roots included.', 'Loosen the soil 20 to 30cm deep.','Mix in the compost with the loose soil.','Make beds about 1meter wide with paths between them.','Plant your seeds and mulch heavily'],
        mistakes: 'Walking on beds, fresh compost used for young plants, digging clay when wet',
        crops: ['tomato','cabbage', 'beans', 'onion', 'kale', 'amaranth', 'nightshade', 'okra']
    },
    {
        id: 'keyhole', name: 'Keyhole Garden', tagline: 'A round raised bed with a compost basket in the middle.', cost: 'Low to medium', effort: 'Low once built', time: 'A weekend', best: 'Dry seasons, kitchen scraps',
        needs: ['Stones of bricks for a 1m high wall','Sticks and wire mesh for central basket','Branches, dry leaves, soil and compost', 'Kitchen scraps and water'],
        steps: ['Mark a circle of about 2meters across with a notch cut in, like a keyhole.','Build the wall around the circle and the notch.','Make a basket about 0.5meters wide in the centre.','Fill the bed in layers: branches, dry leaves, the soil and compost.','Slope the fop towards the basket.','Feed scraps and water into the basket and plant around it.'],
        mistakes: 'Making the circle too wide to reach, a basket that blocks water, forgetting to feed the basket.',
        crops: ['kale','spinach','amaranth','nightshade','onion','herbs','tomato']
    },
    {
        id: 'hanging-gutters', name: 'Hanging gutter planters', tagline: 'Shallow planters hung along a wall', cost: 'Low', effort: 'Low', time: 'About an hour', best: 'Walls, small balconies',
        needs: ['Old gutters, plastic pipe cut length ways, or strong bottles','Wire or rope','A drill/ Nail and hammer','Light soil mix','Seedlings'],
        steps: ['Drill drainage holes along the base.','Hang the planters on a sunny wall with strong rope or wire.','Fill with the light soil mix.','Plant you crops with shallow roots.','Water gently and often as shallow soil dries up fast.'],
        mistakes: 'Planters to heavy for the fixation, no drainage, deep rooted plants.',
        crops: ['herbs','spinach','onion','amaranth']
    }
];