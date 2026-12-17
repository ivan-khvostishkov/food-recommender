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

    // A professional kitchen: a representative gastronorm set, cookware, knives and tools
    static cooking() {
        // Gastronorm: a small mixed set rather than every size x depth x material. Together these items
        // cover the sizes 2/1, 1/1, 2/3, 1/2, 1/3, 1/4, 1/6, 1/9 and 2/4, the heights 2, 3.5, 4, 6.5, 10, 15
        // and 20 cm, and every catalog material. Names follow the catalog's product terms. "oven safe" only
        // where the catalog marks the product oven safe or it is a baking sheet; anything else is
        // "not oven safe". Oven-safe items are at most GN 2/3 (35.4 x 32.5 cm), to fit a home oven.
        const gastronorm = [
            'Container GN 2/3 h 6.5 cm, stainless steel, oven safe #gnoven',
            'Container GN 1/9 h 6.5 cm, stainless steel, oven safe #gnoven',
            'Container perforated GN 1/2 h 10 cm, stainless steel, oven safe #gnoven',
            'Container with falling handles GN 1/3 h 15 cm, stainless steel, oven safe #gnoven',
            'Container with fixed handles GN 1/6 h 10 cm, stainless steel, oven safe #gnoven',
            'Container with internal handles GN 1/4 h 20 cm, stainless steel, oven safe #gnoven',
            'Container GN 1/4 h 2 cm, porcelain, oven safe #gnoven',
            'Container GN 1/2 h 6.5 cm, induction porcelain, oven safe #gnoven',
            'Baking sheet GN 2/3 h 4 cm, stainless steel, oven safe #gnoven',
            'Baking sheet GN 1/2 h 2 cm, aluminium, oven safe #gnoven',
            'Baking sheet GN 2/3 h 6.5 cm, non-stick aluminium, oven safe #gnoven',
            'Lid GN 2/3, stainless steel, oven safe #gnoven',
            'Lid with notched edge for handles GN 1/6, stainless steel, oven safe #gnoven',

            'Container GN 2/1 h 20 cm, Tritan, not oven safe #gnstorage',
            'Container GN 1/1 h 3.5 cm, polypropylene, not oven safe #gnstorage',
            'Container GN 1/6 h 15 cm, polycarbonate, not oven safe #gnstorage',
            'Container GN 1/9 h 10 cm, IML polypropylene, not oven safe #gnstorage',
            'Container GN 2/4 h 10 cm, melamine, not oven safe #gnstorage',
            'Lid GN 2/1, Tritan, not oven safe #gnstorage',
            'Lid with seal GN 1/1, stainless steel, not oven safe #gnstorage',
            'Lid hermetic GN 1/3, Tritan, not oven safe #gnstorage',
            'Lid GN 1/6, polypropylene, not oven safe #gnstorage',
            'Drainer plate GN 1/2, stainless steel, not oven safe #gnstorage',
            'Wire grid with edge GN 2/1, stainless steel, not oven safe #gnstorage',
            'Adaptor bar for GN 1/1, stainless steel, not oven safe #gnstorage',
            'Markers for IML polypropylene GN containers #gnstorage'
        ];

        return {
            title: 'Mise en Place',
            description: 'Mise en Place: a professional kitchen, from a representative gastronorm set to knives, pans and pastry tools',
            groups: [
                {name: 'Knives', tags: ['knives'], weight: 2},
                {name: 'Preparation', tags: ['prep'], weight: 3},
                {name: 'Cookware', tags: ['cookware'], weight: 3},
                {name: 'Utensils', tags: ['utensils'], weight: 3},
                {name: 'Measuring', tags: ['measuring'], weight: 2},
                {name: 'Pastry and baking', tags: ['pastry'], weight: 2},
                {name: 'Storage and safety', tags: ['storage'], weight: 1},
                {name: 'Gastronorm, oven safe', tags: ['gnoven'], weight: 1},
                {name: 'Gastronorm, not oven safe', tags: ['gnstorage'], weight: 1},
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
