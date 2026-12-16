/*
 * Copyright (c) 2013-2026 NoSocial.Net & Ivan Khvostishkov
 */

// Prebuilt custom lists: "/?cleaning" and "/?cooking" start from these items instead of an empty list.
// Like the food database, each entry is "Name #tag", and groups weigh how often their items are recommended.
// Items are generic product types, deliberately without vendor or brand names.
class PresetLists {
    static get(name) {
        const lists = {cleaning: this.cleaning, cooking: this.cooking};
        return Object.prototype.hasOwnProperty.call(lists, name) ? lists[name].call(this) : null;
    }

    static getTagMap(entries) {
        const tagMap = {};
        entries.forEach(entry => {
            const [name, ...tags] = entry.split(' #');
            tagMap[name] = tags;
        });
        return tagMap;
    }

    // Professional cleaning chemicals for a kitchen, bathroom, laundry and the hands that do the cleaning
    static cleaning() {
        return {
            title: 'Spotless Shift',
            description: 'Spotless Shift: professional cleaning, laundry and hand care for the kitchen and the house',
            groups: [
                {name: 'Kitchen and dishes', tags: ['kitchen'], weight: 3},
                {name: 'Bathroom and toilet', tags: ['bathroom'], weight: 2},
                {name: 'Surfaces and floors', tags: ['surfaces'], weight: 2},
                {name: 'Laundry', tags: ['laundry'], weight: 2},
                {name: 'Hand care', tags: ['hands'], weight: 1},
                {name: 'Air', tags: ['air'], weight: 1},
                {name: 'Other', tags: [], weight: 1}
            ],
            entries: [
                'Washing-up liquid #kitchen',
                'Dishwasher tablets #kitchen',
                'Dishwasher salt #kitchen',
                'Rinse aid #kitchen',
                'Kitchen degreaser #kitchen',
                'Oven and grill cleaner #kitchen',
                'Stainless steel cleaner #kitchen',
                'Descaler #kitchen',

                'Bathroom cleaner #bathroom',
                'Toilet cleaner #bathroom',
                'Thick bleach #bathroom',
                'Mould remover #bathroom',
                'Drain unblocker #bathroom',
                'Cream cleaner #bathroom',

                'All-purpose cleaner #surfaces',
                'Surface disinfectant spray #surfaces',
                'Glass cleaner #surfaces',
                'Floor cleaner #surfaces',
                'Wood floor cleaner #surfaces',
                'Furniture polish #surfaces',

                'Universal laundry powder #laundry',
                'Colour laundry detergent #laundry',
                'Fabric softener #laundry',
                'Fabric refresher spray #laundry',
                'Oxygen stain remover #laundry',
                'Blood and protein stain remover #laundry',
                'Grease and make-up stain remover #laundry',
                'Rust stain remover #laundry',
                'Chewing gum remover #laundry',

                'Foam hand soap #hands',
                'Sensitive hand soap #hands',
                'Hand cream #hands',
                'Protective hand cream #hands',

                'Air freshener spray #air'
            ]
        };
    }

    // A professional kitchen: gastronorm in every size, depth and material, cookware, knives and tools
    static cooking() {
        // Gastronorm sizes in mm: 2/1 650x530, 1/1 530x325, 2/3 354x325, 1/2 325x265, 1/3 325x176,
        // 1/4 265x162, 1/6 176x162, 1/9 176x108, 2/4 530x162, 2/8 325x132
        const ALL_DEPTHS = [20, 40, 65, 100, 150, 200];
        const DEEP = [65, 100, 150, 200];
        const HANDLES = [100, 150, 200];
        const gn = (sizes, describe, tag) => Object.entries(sizes).flatMap(([size, depths]) =>
            depths.map(depth => `GN ${size} ${depth} mm ${describe} #${tag}`));
        const gnFlat = (sizes, describe, tag) => sizes.map(size => `GN ${size} ${describe} #${tag}`);
        const PLASTIC_SIZES = {'1/1': DEEP, '1/2': DEEP, '1/3': DEEP, '1/4': DEEP, '1/6': DEEP, '1/9': [65, 100]};
        const LID_SIZES = ['2/1', '1/1', '2/3', '1/2', '1/3', '1/4', '1/6', '1/9', '2/4', '2/8'];

        // Oven-grade containers are heavy-gauge 18/10 stainless with reinforced rims: they keep their shape
        // at oven heat. Light-gauge serving containers are thinner steel for bain-maries, buffets and
        // cold display; they bend in a hot oven, so the two are listed apart.
        const gastronorm = [
            ...gn({
                '2/1': ALL_DEPTHS, '1/1': ALL_DEPTHS, '2/3': ALL_DEPTHS, '1/2': ALL_DEPTHS,
                '1/3': DEEP, '1/4': DEEP, '1/6': DEEP, '1/9': [65, 100], '2/4': [65, 100, 150], '2/8': [65, 100, 150]
            }, 'container, oven-grade 18/10 stainless', 'gnoven'),
            ...gn({'2/1': ALL_DEPTHS, '1/1': ALL_DEPTHS, '2/3': DEEP, '1/2': ALL_DEPTHS},
                'perforated container, oven-grade stainless (steaming)', 'gnoven'),
            ...gn({'1/1': DEEP, '1/2': [150, 200]},
                'perforated container with folding handles, oven-grade stainless', 'gnoven'),
            ...gn({'2/1': HANDLES, '1/1': DEEP, '1/2': HANDLES, '1/3': HANDLES, '1/4': HANDLES, '1/6': HANDLES},
                'container with drop handles, oven-grade stainless', 'gnoven'),
            ...gn({'1/1': HANDLES, '1/2': HANDLES, '1/3': HANDLES, '1/4': HANDLES, '1/6': [100, 150]},
                'container with fixed handles, oven-grade stainless', 'gnoven'),
            ...gn({'1/4': [200]}, 'container with internal handles, oven-grade stainless', 'gnoven'),
            ...gn({'2/1': [20, 40, 65], '1/1': [20, 40, 65], '2/3': [20, 40, 65], '1/2': [20, 40, 65]},
                'baking tray, oven-grade stainless', 'gnoven'),
            ...gn({'1/1': [20, 40, 65]}, 'non-stick baking tray, stainless', 'gnoven'),
            ...gn({'1/1': [20, 40, 65]}, 'enamelled steel baking tray', 'gnoven'),
            ...gn({'2/3': [20, 40, 65], '1/2': [20, 40, 65]}, 'aluminium baking tray', 'gnoven'),
            ...gn({'2/3': [20, 40, 65], '1/2': [20, 40, 65]}, 'non-stick aluminium baking tray', 'gnoven'),
            ...gn({'1/1': [20, 65], '2/3': [65], '1/2': [20, 65], '1/3': [20, 65], '1/4': [20, 65], '2/4': [20, 65]},
                'porcelain dish (oven to table)', 'gnoven'),
            ...gn({'1/1': [65], '2/3': [65], '1/2': [65], '1/3': [65], '1/4': [65], '2/4': [65]},
                'induction porcelain dish (oven, hob and table)', 'gnoven'),

            ...gn({
                '1/1': [65, 100, 150], '2/3': [65, 100, 150], '1/2': [65, 100, 150], '1/3': [65, 100, 150],
                '1/4': [65, 100, 150], '1/6': [65, 100, 150], '1/9': [65, 100], '2/4': [65, 100, 150], '2/8': [65, 100, 150]
            }, 'container, light-gauge serving stainless (bain-marie, not for oven)', 'gnserving'),
            ...gn({'1/1': [65, 100], '1/2': [65, 100], '1/3': [65, 100], '1/4': [65, 100], '1/6': [65, 100], '2/4': [65, 100]},
                'melamine buffet container (not for oven)', 'gnserving'),

            ...gn({'2/1': [150, 200], ...PLASTIC_SIZES}, 'polycarbonate container (cold and hot holding, not for oven)', 'gncold'),
            ...gn({...PLASTIC_SIZES, '1/1': [35, ...DEEP]}, 'polypropylene container (cold storage, not for oven)', 'gncold'),
            ...gn(PLASTIC_SIZES, 'polypropylene container with label area (cold storage, not for oven)', 'gncold'),
            ...gn({'2/1': [200], ...PLASTIC_SIZES}, 'Tritan container (cold storage, not for oven)', 'gncold'),

            ...gnFlat(LID_SIZES, 'lid, stainless', 'gnparts'),
            ...gnFlat(['1/1', '2/3', '1/2', '1/3', '1/4', '1/6'], 'lid with ladle notch, stainless', 'gnparts'),
            ...gnFlat(['1/1', '1/2', '1/3', '1/4', '1/6'], 'lid with handle notches, stainless', 'gnparts'),
            ...gnFlat(['1/1', '1/2', '1/4', '1/6'], 'lid with handle and ladle notches, stainless', 'gnparts'),
            ...gnFlat(['1/1', '2/3', '1/2', '1/3', '1/4', '1/6'], 'lid with silicone seal, stainless (not for oven)', 'gnparts'),
            ...gnFlat(['1/1', '1/2', '1/3', '1/4', '1/6', '1/9'], 'lid, polycarbonate', 'gnparts'),
            ...gnFlat(['1/1', '1/2', '1/3', '1/4', '1/6', '1/9'], 'lid, polypropylene', 'gnparts'),
            ...gnFlat(['2/1', '1/1', '1/2', '1/3', '1/4', '1/6', '1/9'], 'lid, Tritan', 'gnparts'),
            ...gnFlat(['1/1', '1/3', '1/6'], 'airtight lid, Tritan', 'gnparts'),
            ...gnFlat(['1/1', '1/2', '1/3', '1/4', '1/6'], 'lid for melamine container', 'gnparts'),
            ...gnFlat(['1/1', '1/2', '1/3'], 'drainer plate, stainless', 'gnparts'),
            ...gnFlat(['2/1', '1/1', '1/2', '1/3', '1/4', '1/6'], 'drainer plate, plastic', 'gnparts'),
            ...gnFlat(['2/1', '1/1', '2/3', '1/2'], 'wire grid, stainless', 'gnparts'),
            ...gnFlat(['2/1', '1/1'], 'wire grid with edge, stainless', 'gnparts'),
            ...gnFlat(['1/1'], 'roasting grid, enamelled', 'gnparts'),
            ...gnFlat(['2/1', '1/1'], 'adaptor bar, stainless', 'gnparts'),
            'GN container label markers #gnparts',
            'GN tray trolley #gnparts'
        ];

        return {
            title: 'Mise en Place',
            description: 'Mise en Place: a professional kitchen, from gastronorm in every size, depth and material to knives, pans and pastry tools',
            groups: [
                {name: 'Knives', tags: ['knives'], weight: 2},
                {name: 'Preparation', tags: ['prep'], weight: 3},
                {name: 'Cookware', tags: ['cookware'], weight: 3},
                {name: 'Utensils', tags: ['utensils'], weight: 3},
                {name: 'Measuring', tags: ['measuring'], weight: 2},
                {name: 'Pastry and baking', tags: ['pastry'], weight: 2},
                {name: 'Storage and safety', tags: ['storage'], weight: 1},
                {name: 'Gastronorm for the oven', tags: ['gnoven'], weight: 2},
                {name: 'Gastronorm for serving', tags: ['gnserving'], weight: 1},
                {name: 'Gastronorm for cold storage', tags: ['gncold'], weight: 1},
                {name: 'Gastronorm lids and parts', tags: ['gnparts'], weight: 1},
                {name: 'Other', tags: [], weight: 1}
            ],
            entries: [
                "Chef's knife 20 cm #knives",
                "Chef's knife 26 cm #knives",
                'Paring knife #knives',
                'Vegetable knife #knives',
                'Boning knife #knives',
                'Filleting knife #knives',
                'Carving knife #knives',
                'Slicing knife #knives',
                'Bread knife #knives',
                'Salmon knife #knives',
                'Ham knife #knives',
                'Cleaver #knives',
                'Santoku knife #knives',
                'Nakiri knife #knives',
                'Sashimi knife #knives',
                'Turning knife #knives',
                'Cheese knife #knives',
                'Parmesan knife #knives',
                'Frozen food knife #knives',
                'Steak knives #knives',
                'Sharpening steel #knives',
                'Diamond sharpening steel #knives',
                'Whetstone #knives',
                'Knife sharpener #knives',
                'Magnetic knife bar #knives',
                'Knife roll #knives',
                'Cut-resistant glove #knives',

                'Mandoline slicer #prep',
                'Spiral vegetable slicer #prep',
                'Swivel peeler #prep',
                'Y-shaped peeler #prep',
                'Julienne peeler #prep',
                'Asparagus peeler #prep',
                'Tomato peeler #prep',
                'Box grater #prep',
                'Fine rasp grater #prep',
                'Cheese slicer #prep',
                'Apple corer #prep',
                'Courgette corer #prep',
                'Pineapple corer #prep',
                'Melon baller #prep',
                'Lemon zester #prep',
                'Channel knife #prep',
                'Garlic press #prep',
                'Herb scissors #prep',
                'Kitchen scissors #prep',
                'Poultry shears #prep',
                'Fish scaler #prep',
                'Fish bone tweezers #prep',
                'Meat tenderiser #prep',
                'Mortar and pestle #prep',
                'Salad spinner #prep',
                'Potato masher #prep',
                'Food mill #prep',
                'Egg slicer #prep',
                'Can opener #prep',
                'Cutting board, red (raw meat) #prep',
                'Cutting board, blue (raw fish) #prep',
                'Cutting board, yellow (poultry) #prep',
                'Cutting board, green (vegetables and fruit) #prep',
                'Cutting board, white (dairy and bread) #prep',
                'Cutting board, brown (cooked meat) #prep',
                'Wooden cutting board #prep',
                'Cutting board rack #prep',

                'Stock pot #cookware',
                'Asparagus pot #cookware',
                'Pasta cooker with inserts #cookware',
                'Casserole pot #cookware',
                'Low casserole #cookware',
                'Sauce pan #cookware',
                'Sauté pan #cookware',
                'Curved sauté pan (sauteuse) #cookware',
                'Sugar pan, copper #cookware',
                'Bain-marie pot #cookware',
                'Double boiler #cookware',
                'Steamer insert #cookware',
                'Braising pan #cookware',
                'Roasting pan with rack #cookware',
                'Frying pan, stainless 3-ply #cookware',
                'Frying pan, non-stick #cookware',
                'Frying pan, carbon steel #cookware',
                'Frying pan, cast iron #cookware',
                'Crêpe pan #cookware',
                'Blini pan #cookware',
                'Grill pan #cookware',
                'Paella pan #cookware',
                'Wok #cookware',
                'Fish kettle #cookware',
                'Cast iron cocotte #cookware',
                'Gratin dish #cookware',
                'Soufflé dish #cookware',
                'Pan lids #cookware',
                'Colander #cookware',
                'Conical strainer (chinois) #cookware',
                'Fine-mesh sieve #cookware',
                'Frying basket #cookware',
                'Fry dripping tray #cookware',

                'Ladle #utensils',
                'Sauce ladle with spout #utensils',
                'Perforated ladle #utensils',
                'Skimmer #utensils',
                'Spider strainer #utensils',
                'Kitchen spoon #utensils',
                'Perforated spoon #utensils',
                'Slotted turner #utensils',
                'Fish spatula #utensils',
                'Burger spatula #utensils',
                'Lasagne spatula #utensils',
                'Offset spatula #utensils',
                'Silicone spatula #utensils',
                'Wooden spoon #utensils',
                'Balloon whisk #utensils',
                'Sauce whisk #utensils',
                'Kitchen tongs #utensils',
                'Grill tweezers #utensils',
                'Plating tweezers #utensils',
                'Carving fork #utensils',
                'Spaghetti server #utensils',
                'Basting brush #utensils',
                'Funnel #utensils',
                'Mixing bowl, stainless #utensils',
                'Pan scraper #utensils',

                'Probe thermometer with alarm #measuring',
                'Instant-read pocket thermometer #measuring',
                'Infrared thermometer #measuring',
                'Oven thermometer #measuring',
                'Fridge and freezer thermometer #measuring',
                'Sugar and frying thermometer #measuring',
                'Kitchen timer #measuring',
                'Digital kitchen scale #measuring',
                'Precision scale 0.1 g #measuring',
                'Measuring jug #measuring',
                'Measuring cups #measuring',
                'Measuring spoons #measuring',
                'Squeeze bottles #measuring',
                'Dosing scoop #measuring',

                'Rolling pin #pastry',
                'Pastry brush #pastry',
                'Piping bags #pastry',
                'Piping nozzle set #pastry',
                'Bench scraper #pastry',
                'Bowl scraper #pastry',
                'Pastry wheel #pastry',
                'Lattice roller cutter #pastry',
                'Pastry cutter set #pastry',
                'Pastry rings #pastry',
                'Tart rings #pastry',
                'Tartlet moulds #pastry',
                'Cake tin #pastry',
                'Springform tin #pastry',
                'Loaf tin #pastry',
                'Muffin tin #pastry',
                'Silicone moulds #pastry',
                'Chocolate moulds #pastry',
                'Silicone baking mat #pastry',
                'Perforated baking tray #pastry',
                'Pizza tray #pastry',
                'Pizza peel #pastry',
                'Pizza cutter #pastry',
                'Bread proofing basket #pastry',
                'Bread lame #pastry',
                'Cooling rack #pastry',
                'Cake turntable #pastry',
                'Cake comb #pastry',
                'Stencils #pastry',
                'Acetate sheets #pastry',
                'Pastry guitar #pastry',
                'Flour dredger #pastry',
                "Blowtorch (crème brûlée) #pastry",
                'Whipped cream siphon #pastry',
                'Ice cream scoop #pastry',

                'Food storage containers #storage',
                'Airtight jars #storage',
                'Insulated food carrier #storage',
                'Allergen labels #storage',
                'Day dot labels #storage',
                'Food wrap dispenser #storage',
                'Vacuum bags #storage',
                'Knife steriliser #storage',
                'Oven gloves #storage',
                'Heat-resistant handle sleeves #storage',
                "Chef's apron #storage",
                'Kitchen towels #storage',
                'Bin with pedal #storage',

                ...gastronorm
            ]
        };
    }
}
