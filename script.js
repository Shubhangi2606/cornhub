// Global variables
let cart = []; // Cart structure: {vendorId, productName, price, quantity, vendorName}
let cartCount = 0;

let currentLocation = 'Select Location';
let vendors = [];
let reviews = []; // Store reviews data

// Pincode mapping for different cities and areas
const pincodeMapping = {
    // Delhi Pincodes
    '110001': 'Delhi', '110002': 'Delhi', '110003': 'Delhi', '110004': 'Delhi', '110005': 'Delhi',
    '110006': 'Delhi', '110007': 'Delhi', '110008': 'Delhi', '110009': 'Delhi', '110010': 'Delhi',
    '110011': 'Delhi', '110012': 'Delhi', '110013': 'Delhi', '110014': 'Delhi', '110015': 'Delhi',
    '110016': 'Delhi', '110017': 'Delhi', '110018': 'Delhi', '110019': 'Delhi', '110020': 'Delhi',
    '110021': 'Delhi', '110022': 'Delhi', '110023': 'Delhi', '110024': 'Delhi', '110025': 'Delhi',
    '110026': 'Delhi', '110027': 'Delhi', '110028': 'Delhi', '110029': 'Delhi', '110030': 'Delhi',
    '110031': 'Delhi', '110032': 'Delhi', '110033': 'Delhi', '110034': 'Delhi', '110035': 'Delhi',
    '110036': 'Delhi', '110037': 'Delhi', '110038': 'Delhi', '110039': 'Delhi', '110040': 'Delhi',
    '110041': 'Delhi', '110042': 'Delhi', '110043': 'Delhi', '110044': 'Delhi', '110045': 'Delhi',
    '110046': 'Delhi', '110047': 'Delhi', '110048': 'Delhi', '110049': 'Delhi', '110050': 'Delhi',
    '110051': 'Delhi', '110052': 'Delhi', '110053': 'Delhi', '110054': 'Delhi', '110055': 'Delhi',
    '110056': 'Delhi', '110057': 'Delhi', '110058': 'Delhi', '110059': 'Delhi', '110060': 'Delhi',
    '110061': 'Delhi', '110062': 'Delhi', '110063': 'Delhi', '110064': 'Delhi', '110065': 'Delhi',
    '110066': 'Delhi', '110067': 'Delhi', '110068': 'Delhi', '110069': 'Delhi', '110070': 'Delhi',
    '110071': 'Delhi', '110072': 'Delhi', '110073': 'Delhi', '110074': 'Delhi', '110075': 'Delhi',
    '110076': 'Delhi', '110077': 'Delhi', '110078': 'Delhi', '110079': 'Delhi', '110080': 'Delhi',
    '110081': 'Delhi', '110082': 'Delhi', '110083': 'Delhi', '110084': 'Delhi', '110085': 'Delhi',
    '110086': 'Delhi', '110087': 'Delhi', '110088': 'Delhi', '110089': 'Delhi', '110090': 'Delhi',
    '110091': 'Delhi', '110092': 'Delhi', '110093': 'Delhi', '110094': 'Delhi', '110095': 'Delhi',
    '110096': 'Delhi', '110097': 'Delhi', '110098': 'Delhi', '110099': 'Delhi', '110100': 'Delhi',
    
    // Mumbai Pincodes
    '400001': 'Mumbai', '400002': 'Mumbai', '400003': 'Mumbai', '400004': 'Mumbai', '400005': 'Mumbai',
    '400006': 'Mumbai', '400007': 'Mumbai', '400008': 'Mumbai', '400009': 'Mumbai', '400010': 'Mumbai',
    '400011': 'Mumbai', '400012': 'Mumbai', '400013': 'Mumbai', '400014': 'Mumbai', '400015': 'Mumbai',
    '400016': 'Mumbai', '400017': 'Mumbai', '400018': 'Mumbai', '400019': 'Mumbai', '400020': 'Mumbai',
    '400021': 'Mumbai', '400022': 'Mumbai', '400023': 'Mumbai', '400024': 'Mumbai', '400025': 'Mumbai',
    '400026': 'Mumbai', '400027': 'Mumbai', '400028': 'Mumbai', '400029': 'Mumbai', '400030': 'Mumbai',
    '400031': 'Mumbai', '400032': 'Mumbai', '400033': 'Mumbai', '400034': 'Mumbai', '400035': 'Mumbai',
    '400036': 'Mumbai', '400037': 'Mumbai', '400038': 'Mumbai', '400039': 'Mumbai', '400040': 'Mumbai',
    '400041': 'Mumbai', '400042': 'Mumbai', '400043': 'Mumbai', '400044': 'Mumbai', '400045': 'Mumbai',
    '400046': 'Mumbai', '400047': 'Mumbai', '400048': 'Mumbai', '400049': 'Mumbai', '400050': 'Mumbai',
    '400051': 'Mumbai', '400052': 'Mumbai', '400053': 'Mumbai', '400054': 'Mumbai', '400055': 'Mumbai',
    '400056': 'Mumbai', '400057': 'Mumbai', '400058': 'Mumbai', '400059': 'Mumbai', '400060': 'Mumbai',
    '400061': 'Mumbai', '400062': 'Mumbai', '400063': 'Mumbai', '400064': 'Mumbai', '400065': 'Mumbai',
    '400066': 'Mumbai', '400067': 'Mumbai', '400068': 'Mumbai', '400069': 'Mumbai', '400070': 'Mumbai',
    '400071': 'Mumbai', '400072': 'Mumbai', '400073': 'Mumbai', '400074': 'Mumbai', '400075': 'Mumbai',
    '400076': 'Mumbai', '400077': 'Mumbai', '400078': 'Mumbai', '400079': 'Mumbai', '400080': 'Mumbai',
    '400081': 'Mumbai', '400082': 'Mumbai', '400083': 'Mumbai', '400084': 'Mumbai', '400085': 'Mumbai',
    '400086': 'Mumbai', '400087': 'Mumbai', '400088': 'Mumbai', '400089': 'Mumbai', '400090': 'Mumbai',
    '400091': 'Mumbai', '400092': 'Mumbai', '400093': 'Mumbai', '400094': 'Mumbai', '400095': 'Mumbai',
    '400096': 'Mumbai', '400097': 'Mumbai', '400098': 'Mumbai', '400099': 'Mumbai', '400100': 'Mumbai',
    
    // Bangalore Pincodes
    '560001': 'Bangalore', '560002': 'Bangalore', '560003': 'Bangalore', '560004': 'Bangalore', '560005': 'Bangalore',
    '560006': 'Bangalore', '560007': 'Bangalore', '560008': 'Bangalore', '560009': 'Bangalore', '560010': 'Bangalore',
    '560011': 'Bangalore', '560012': 'Bangalore', '560013': 'Bangalore', '560014': 'Bangalore', '560015': 'Bangalore',
    '560016': 'Bangalore', '560017': 'Bangalore', '560018': 'Bangalore', '560019': 'Bangalore', '560020': 'Bangalore',
    '560021': 'Bangalore', '560022': 'Bangalore', '560023': 'Bangalore', '560024': 'Bangalore', '560025': 'Bangalore',
    '560026': 'Bangalore', '560027': 'Bangalore', '560028': 'Bangalore', '560029': 'Bangalore', '560030': 'Bangalore',
    '560031': 'Bangalore', '560032': 'Bangalore', '560033': 'Bangalore', '560034': 'Bangalore', '560035': 'Bangalore',
    '560036': 'Bangalore', '560037': 'Bangalore', '560038': 'Bangalore', '560039': 'Bangalore', '560040': 'Bangalore',
    '560041': 'Bangalore', '560042': 'Bangalore', '560043': 'Bangalore', '560044': 'Bangalore', '560045': 'Bangalore',
    '560046': 'Bangalore', '560047': 'Bangalore', '560048': 'Bangalore', '560049': 'Bangalore', '560050': 'Bangalore',
    '560051': 'Bangalore', '560052': 'Bangalore', '560053': 'Bangalore', '560054': 'Bangalore', '560055': 'Bangalore',
    '560056': 'Bangalore', '560057': 'Bangalore', '560058': 'Bangalore', '560059': 'Bangalore', '560060': 'Bangalore',
    '560061': 'Bangalore', '560062': 'Bangalore', '560063': 'Bangalore', '560064': 'Bangalore', '560065': 'Bangalore',
    '560066': 'Bangalore', '560067': 'Bangalore', '560068': 'Bangalore', '560069': 'Bangalore', '560070': 'Bangalore',
    '560071': 'Bangalore', '560072': 'Bangalore', '560073': 'Bangalore', '560074': 'Bangalore', '560075': 'Bangalore',
    '560076': 'Bangalore', '560077': 'Bangalore', '560078': 'Bangalore', '560079': 'Bangalore', '560080': 'Bangalore',
    '560081': 'Bangalore', '560082': 'Bangalore', '560083': 'Bangalore', '560084': 'Bangalore', '560085': 'Bangalore',
    '560086': 'Bangalore', '560087': 'Bangalore', '560088': 'Bangalore', '560089': 'Bangalore', '560090': 'Bangalore',
    '560091': 'Bangalore', '560092': 'Bangalore', '560093': 'Bangalore', '560094': 'Bangalore', '560095': 'Bangalore',
    '560096': 'Bangalore', '560097': 'Bangalore', '560098': 'Bangalore', '560099': 'Bangalore', '560100': 'Bangalore',
    
    // Chennai Pincodes
    '600001': 'Chennai', '600002': 'Chennai', '600003': 'Chennai', '600004': 'Chennai', '600005': 'Chennai',
    '600006': 'Chennai', '600007': 'Chennai', '600008': 'Chennai', '600009': 'Chennai', '600010': 'Chennai',
    '600011': 'Chennai', '600012': 'Chennai', '600013': 'Chennai', '600014': 'Chennai', '600015': 'Chennai',
    '600016': 'Chennai', '600017': 'Chennai', '600018': 'Chennai', '600019': 'Chennai', '600020': 'Chennai',
    '600021': 'Chennai', '600022': 'Chennai', '600023': 'Chennai', '600024': 'Chennai', '600025': 'Chennai',
    '600026': 'Chennai', '600027': 'Chennai', '600028': 'Chennai', '600029': 'Chennai', '600030': 'Chennai',
    '600031': 'Chennai', '600032': 'Chennai', '600033': 'Chennai', '600034': 'Chennai', '600035': 'Chennai',
    '600036': 'Chennai', '600037': 'Chennai', '600038': 'Chennai', '600039': 'Chennai', '600040': 'Chennai',
    '600041': 'Chennai', '600042': 'Chennai', '600043': 'Chennai', '600044': 'Chennai', '600045': 'Chennai',
    '600046': 'Chennai', '600047': 'Chennai', '600048': 'Chennai', '600049': 'Chennai', '600050': 'Chennai',
    '600051': 'Chennai', '600052': 'Chennai', '600053': 'Chennai', '600054': 'Chennai', '600055': 'Chennai',
    '600056': 'Chennai', '600057': 'Chennai', '600058': 'Chennai', '600059': 'Chennai', '600060': 'Chennai',
    '600061': 'Chennai', '600062': 'Chennai', '600063': 'Chennai', '600064': 'Chennai', '600065': 'Chennai',
    '600066': 'Chennai', '600067': 'Chennai', '600068': 'Chennai', '600069': 'Chennai', '600070': 'Chennai',
    '600071': 'Chennai', '600072': 'Chennai', '600073': 'Chennai', '600074': 'Chennai', '600075': 'Chennai',
    '600076': 'Chennai', '600077': 'Chennai', '600078': 'Chennai', '600079': 'Chennai', '600080': 'Chennai',
    '600081': 'Chennai', '600082': 'Chennai', '600083': 'Chennai', '600084': 'Chennai', '600085': 'Chennai',
    '600086': 'Chennai', '600087': 'Chennai', '600088': 'Chennai', '600089': 'Chennai', '600090': 'Chennai',
    '600091': 'Chennai', '600092': 'Chennai', '600093': 'Chennai', '600094': 'Chennai', '600095': 'Chennai',
    '600096': 'Chennai', '600097': 'Chennai', '600098': 'Chennai', '600099': 'Chennai', '600100': 'Chennai',
    
    // Kolkata Pincodes
    '700001': 'Kolkata', '700002': 'Kolkata', '700003': 'Kolkata', '700004': 'Kolkata', '700005': 'Kolkata',
    '700006': 'Kolkata', '700007': 'Kolkata', '700008': 'Kolkata', '700009': 'Kolkata', '700010': 'Kolkata',
    '700011': 'Kolkata', '700012': 'Kolkata', '700013': 'Kolkata', '700014': 'Kolkata', '700015': 'Kolkata',
    '700016': 'Kolkata', '700017': 'Kolkata', '700018': 'Kolkata', '700019': 'Kolkata', '700020': 'Kolkata',
    '700021': 'Kolkata', '700022': 'Kolkata', '700023': 'Kolkata', '700024': 'Kolkata', '700025': 'Kolkata',
    '700026': 'Kolkata', '700027': 'Kolkata', '700028': 'Kolkata', '700029': 'Kolkata', '700030': 'Kolkata',
    '700031': 'Kolkata', '700032': 'Kolkata', '700033': 'Kolkata', '700034': 'Kolkata', '700035': 'Kolkata',
    '700036': 'Kolkata', '700037': 'Kolkata', '700038': 'Kolkata', '700039': 'Kolkata', '700040': 'Kolkata',
    '700041': 'Kolkata', '700042': 'Kolkata', '700043': 'Kolkata', '700044': 'Kolkata', '700045': 'Kolkata',
    '700046': 'Kolkata', '700047': 'Kolkata', '700048': 'Kolkata', '700049': 'Kolkata', '700050': 'Kolkata',
    '700051': 'Kolkata', '700052': 'Kolkata', '700053': 'Kolkata', '700054': 'Kolkata', '700055': 'Kolkata',
    '700056': 'Kolkata', '700057': 'Kolkata', '700058': 'Kolkata', '700059': 'Kolkata', '700060': 'Kolkata',
    '700061': 'Kolkata', '700062': 'Kolkata', '700063': 'Kolkata', '700064': 'Kolkata', '700065': 'Kolkata',
    '700066': 'Kolkata', '700067': 'Kolkata', '700068': 'Kolkata', '700069': 'Kolkata', '700070': 'Kolkata',
    '700071': 'Kolkata', '700072': 'Kolkata', '700073': 'Kolkata', '700074': 'Kolkata', '700075': 'Kolkata',
    '700076': 'Kolkata', '700077': 'Kolkata', '700078': 'Kolkata', '700079': 'Kolkata', '700080': 'Kolkata',
    '700081': 'Kolkata', '700082': 'Kolkata', '700083': 'Kolkata', '700084': 'Kolkata', '700085': 'Kolkata',
    '700086': 'Kolkata', '700087': 'Kolkata', '700088': 'Kolkata', '700089': 'Kolkata', '700090': 'Kolkata',
    '700091': 'Kolkata', '700092': 'Kolkata', '700093': 'Kolkata', '700094': 'Kolkata', '700095': 'Kolkata',
    '700096': 'Kolkata', '700097': 'Kolkata', '700098': 'Kolkata', '700099': 'Kolkata', '700100': 'Kolkata',
    
    // Pune Pincodes
    '411001': 'Pune', '411002': 'Pune', '411003': 'Pune', '411004': 'Pune', '411005': 'Pune',
    '411006': 'Pune', '411007': 'Pune', '411008': 'Pune', '411009': 'Pune', '411010': 'Pune',
    '411011': 'Pune', '411012': 'Pune', '411013': 'Pune', '411014': 'Pune', '411015': 'Pune',
    '411016': 'Pune', '411017': 'Pune', '411018': 'Pune', '411019': 'Pune', '411020': 'Pune',
    '411021': 'Pune', '411022': 'Pune', '411023': 'Pune', '411024': 'Pune', '411025': 'Pune',
    '411026': 'Pune', '411027': 'Pune', '411028': 'Pune', '411029': 'Pune', '411030': 'Pune',
    '411031': 'Pune', '411032': 'Pune', '411033': 'Pune', '411034': 'Pune', '411035': 'Pune',
    '411036': 'Pune', '411037': 'Pune', '411038': 'Pune', '411039': 'Pune', '411040': 'Pune',
    '411041': 'Pune', '411042': 'Pune', '411043': 'Pune', '411044': 'Pune', '411045': 'Pune',
    '411046': 'Pune', '411047': 'Pune', '411048': 'Pune', '411049': 'Pune', '411050': 'Pune',
    '411051': 'Pune', '411052': 'Pune', '411053': 'Pune', '411054': 'Pune', '411055': 'Pune',
    '411056': 'Pune', '411057': 'Pune', '411058': 'Pune', '411059': 'Pune', '411060': 'Pune',
    '411061': 'Pune', '411062': 'Pune', '411063': 'Pune', '411064': 'Pune', '411065': 'Pune',
    '411066': 'Pune', '411067': 'Pune', '411068': 'Pune', '411069': 'Pune', '411070': 'Pune',
    '411071': 'Pune', '411072': 'Pune', '411073': 'Pune', '411074': 'Pune', '411075': 'Pune',
    '411076': 'Pune', '411077': 'Pune', '411078': 'Pune', '411079': 'Pune', '411080': 'Pune',
    '411081': 'Pune', '411082': 'Pune', '411083': 'Pune', '411084': 'Pune', '411085': 'Pune',
    '411086': 'Pune', '411087': 'Pune', '411088': 'Pune', '411089': 'Pune', '411090': 'Pune',
    '411091': 'Pune', '411092': 'Pune', '411093': 'Pune', '411094': 'Pune', '411095': 'Pune',
    '411096': 'Pune', '411097': 'Pune', '411098': 'Pune', '411099': 'Pune', '411100': 'Pune'
};

// Realistic vendors data with authentic corn vendors from each city
const vendorsData = [
    // Delhi Vendors
    {
        id: 1,
        name: 'Rajdhani Corn Corner',
        location: 'Delhi',
        rating: 4.8,
        deliveryTime: '25-30 min',
        pincodes: ['110001', '110002', '110003', '110004', '110005'],
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop&crop=center',
        menu: [
            { name: 'Bhutta (Roasted Corn)', price: 45, description: 'Traditional roasted corn with lemon & spices' },
            { name: 'Butter Corn', price: 60, description: 'Fresh corn with melted butter & herbs' },
            { name: 'Spicy Masala Corn', price: 65, description: 'Corn with red chili, chaat masala & lime' },
            { name: 'Cheese Corn', price: 85, description: 'Grilled corn with mozzarella cheese' },
            { name: 'Corn Chaat', price: 70, description: 'Spicy corn chaat with onions & tomatoes' }
        ]
    },
    {
        id: 2,
        name: 'Chandni Chowk Corn Wala',
        location: 'Delhi',
        rating: 4.6,
        deliveryTime: '20-25 min',
        pincodes: ['110006', '110007', '110008', '110009', '110010'],
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop&crop=center',
        menu: [
            { name: 'Street Style Bhutta', price: 40, description: 'Authentic Delhi street corn' },
            { name: 'Garlic Corn', price: 55, description: 'Corn with garlic butter & herbs' },
            { name: 'Corn Tikki', price: 75, description: 'Crispy corn patties with mint chutney' },
            { name: 'Corn Sandwich', price: 95, description: 'Grilled corn sandwich with cheese' }
        ]
    },
    {
        id: 3,
        name: 'CP Corn Hub',
        location: 'Delhi',
        rating: 4.7,
        deliveryTime: '30-35 min',
        pincodes: ['110011', '110012', '110013', '110014', '110015'],
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop&crop=center',
        menu: [
            { name: 'Premium Sweet Corn', price: 80, description: 'Organic sweet corn with premium butter' },
            { name: 'Corn Pizza', price: 150, description: 'Corn topped pizza slice' },
            { name: 'Corn Burger', price: 120, description: 'Corn patty burger with fresh veggies' },
            { name: 'Corn Smoothie', price: 85, description: 'Healthy corn & milk smoothie' }
        ]
    },

    // Mumbai Vendors
    {
        id: 4,
        name: 'Juhu Beach Corn Stall',
        location: 'Mumbai',
        rating: 4.5,
        deliveryTime: '25-30 min',
        image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=300&h=200&fit=crop&crop=center',
        menu: [
            { name: 'Mumbai Bhutta', price: 50, description: 'Classic Mumbai style roasted corn' },
            { name: 'Spicy Corn', price: 60, description: 'Corn with green chilies & spices' },
            { name: 'Corn Vada Pav', price: 80, description: 'Corn fritter in bread bun' },
            { name: 'Corn Bhel', price: 65, description: 'Corn mixed with puffed rice & chutneys' }
        ]
    },
    {
        id: 5,
        name: 'Bandra Corn Express',
        location: 'Mumbai',
        rating: 4.8,
        deliveryTime: '20-25 min',
        image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=300&h=200&fit=crop&crop=center',
        menu: [
            { name: 'Butter Corn Special', price: 70, description: 'Extra butter with secret spices' },
            { name: 'Cheese Corn Roll', price: 90, description: 'Corn with cheese in roti roll' },
            { name: 'Corn Soup', price: 95, description: 'Hot & spicy corn soup' },
            { name: 'Corn Kebabs', price: 100, description: 'Grilled corn kebabs with mint dip' }
        ]
    },
    {
        id: 6,
        name: 'Marine Drive Corn Corner',
        location: 'Mumbai',
        rating: 4.6,
        deliveryTime: '30-35 min',
        image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=300&h=200&fit=crop&crop=center',
        menu: [
            { name: 'Seaside Corn', price: 55, description: 'Fresh corn with coastal flavors' },
            { name: 'Corn Pakoda', price: 75, description: 'Crispy corn fritters' },
            { name: 'Corn Biryani', price: 120, description: 'Corn biryani with raita' },
            { name: 'Corn Lassi', price: 60, description: 'Sweet corn lassi drink' }
        ]
    },

    // Bangalore Vendors
    {
        id: 7,
        name: 'Tech Park Corn Hub',
        location: 'Bangalore',
        rating: 4.9,
        deliveryTime: '15-20 min',
        image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=300&h=200&fit=crop&crop=center',
        menu: [
            { name: 'Fresh Sweet Corn', price: 45, description: 'Farm fresh sweet corn' },
            { name: 'Grilled Corn Salad', price: 85, description: 'Grilled corn with mixed greens' },
            { name: 'Corn Pasta', price: 130, description: 'Creamy corn pasta with herbs' },
            { name: 'Corn Tacos', price: 95, description: 'Mexican style corn tacos' }
        ]
    },
    {
        id: 8,
        name: 'Koramangala Corn Stop',
        location: 'Bangalore',
        rating: 4.7,
        deliveryTime: '25-30 min',
        image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=300&h=200&fit=crop&crop=center',
        menu: [
            { name: 'South Indian Corn', price: 50, description: 'Corn with coconut & curry leaves' },
            { name: 'Corn Dosa', price: 75, description: 'Corn filled crispy dosa' },
            { name: 'Corn Upma', price: 65, description: 'Healthy corn upma breakfast' },
            { name: 'Corn Idli', price: 80, description: 'Soft corn idlis with sambar' }
        ]
    },

    // Chennai Vendors
    {
        id: 9,
        name: 'Marina Beach Corn Stall',
        location: 'Chennai',
        rating: 4.6,
        deliveryTime: '30-35 min',
        image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=300&h=200&fit=crop&crop=center',
        menu: [
            { name: 'Tamil Nadu Corn', price: 40, description: 'Traditional Tamil style corn' },
            { name: 'Corn Sambar', price: 85, description: 'Corn in tangy sambar' },
            { name: 'Corn Rasam', price: 70, description: 'Spicy corn rasam soup' },
            { name: 'Corn Payasam', price: 90, description: 'Sweet corn kheer dessert' }
        ]
    },
    {
        id: 10,
        name: 'T Nagar Corn Corner',
        location: 'Chennai',
        rating: 4.5,
        deliveryTime: '25-30 min',
        image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=300&h=200&fit=crop&crop=center',
        menu: [
            { name: 'Spicy Corn Curry', price: 95, description: 'Corn in coconut curry' },
            { name: 'Corn Bonda', price: 60, description: 'Deep fried corn balls' },
            { name: 'Corn Chutney', price: 45, description: 'Spicy corn chutney with idli' },
            { name: 'Corn Rice', price: 110, description: 'Lemon corn rice with pickle' }
        ]
    },

    // Kolkata Vendors
    {
        id: 11,
        name: 'Park Street Corn Wala',
        location: 'Kolkata',
        rating: 4.7,
        deliveryTime: '25-30 min',
        image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=300&h=200&fit=crop&crop=center',
        menu: [
            { name: 'Bengali Bhutta', price: 45, description: 'Traditional Bengali style corn' },
            { name: 'Corn Chop', price: 70, description: 'Deep fried corn cutlets' },
            { name: 'Corn Curry', price: 100, description: 'Corn in Bengali curry' },
            { name: 'Corn Luchi', price: 85, description: 'Corn curry with luchi bread' }
        ]
    },
    {
        id: 12,
        name: 'New Market Corn Hub',
        location: 'Kolkata',
        rating: 4.6,
        deliveryTime: '20-25 min',
        image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=300&h=200&fit=crop&crop=center',
        menu: [
            { name: 'Kolkata Street Corn', price: 50, description: 'Classic Kolkata street style' },
            { name: 'Corn Roll', price: 75, description: 'Corn wrapped in paratha' },
            { name: 'Corn Biryani', price: 120, description: 'Corn biryani with raita' },
            { name: 'Corn Mishti', price: 65, description: 'Sweet corn dessert' }
        ]
    },

    // Pune Vendors
    {
        id: 13,
        name: 'FC Road Corn Stop',
        location: 'Pune',
        rating: 4.8,
        deliveryTime: '20-25 min',
        image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=300&h=200&fit=crop&crop=center',
        menu: [
            { name: 'Pune Special Corn', price: 55, description: 'Unique Pune style corn' },
            { name: 'Corn Misal', price: 95, description: 'Corn in spicy misal curry' },
            { name: 'Corn Vada', price: 60, description: 'Maharashtrian corn vada' },
            { name: 'Corn Thalipeeth', price: 80, description: 'Corn flatbread with chutney' }
        ]
    },
    {
        id: 14,
        name: 'Koregaon Park Corn Hub',
        location: 'Pune',
        rating: 4.7,
        deliveryTime: '25-30 min',
        image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=300&h=200&fit=crop&crop=center',
        menu: [
            { name: 'Organic Sweet Corn', price: 65, description: 'Premium organic corn' },
            { name: 'Corn Poha', price: 70, description: 'Corn mixed with poha' },
            { name: 'Corn Sabudana', price: 75, description: 'Corn with sabudana khichdi' },
            { name: 'Corn Kulfi', price: 85, description: 'Frozen corn dessert' }
        ]
    }
];

// Add pincodes to all vendors automatically
vendorsData.forEach((vendor, index) => {
    if (!vendor.pincodes) {
        const cityPincodes = Object.keys(pincodeMapping).filter(pincode => pincodeMapping[pincode] === vendor.location);
        const startIndex = (index % 3) * 5; // Distribute pincodes among vendors in same city
        vendor.pincodes = cityPincodes.slice(startIndex, startIndex + 5);
    }
});

// Sample reviews data
const sampleReviews = [
    // Delhi Reviews
    { id: 1, vendorId: 1, userName: 'Rajesh Kumar', rating: 5, review: 'Amazing bhutta! Fresh and perfectly spiced. The vendor is very friendly and delivers on time.', date: '2024-01-15', verified: true },
    { id: 2, vendorId: 1, userName: 'Priya Sharma', rating: 4, review: 'Good quality corn but a bit expensive. Taste is excellent though.', date: '2024-01-12', verified: true },
    { id: 3, vendorId: 2, userName: 'Amit Singh', rating: 5, review: 'Best street corn in Delhi! Authentic taste and reasonable prices.', date: '2024-01-10', verified: true },
    { id: 4, vendorId: 2, userName: 'Sneha Patel', rating: 4, review: 'Corn tikki is delicious! Quick delivery and fresh ingredients.', date: '2024-01-08', verified: true },
    { id: 5, vendorId: 3, userName: 'Vikram Mehta', rating: 5, review: 'Premium quality corn with excellent service. Worth the price!', date: '2024-01-05', verified: true },
    
    // Mumbai Reviews
    { id: 6, vendorId: 4, userName: 'Rahul Desai', rating: 4, review: 'Classic Mumbai bhutta experience. Perfect for beach visits!', date: '2024-01-14', verified: true },
    { id: 7, vendorId: 4, userName: 'Kavya Iyer', rating: 5, review: 'Corn bhel is amazing! Must try for street food lovers.', date: '2024-01-11', verified: true },
    { id: 8, vendorId: 5, userName: 'Arjun Joshi', rating: 5, review: 'Butter corn special is divine! Fast delivery and great packaging.', date: '2024-01-09', verified: true },
    { id: 9, vendorId: 5, userName: 'Meera Shah', rating: 4, review: 'Good variety of corn dishes. Cheese corn roll is my favorite.', date: '2024-01-07', verified: true },
    { id: 10, vendorId: 6, userName: 'Rohan Agarwal', rating: 5, review: 'Seaside corn has unique flavors. Great service near Marine Drive!', date: '2024-01-04', verified: true },
    
    // Bangalore Reviews
    { id: 11, vendorId: 7, userName: 'Ananya Reddy', rating: 5, review: 'Tech Park Corn Hub is perfect for office lunch! Fresh and healthy.', date: '2024-01-13', verified: true },
    { id: 12, vendorId: 7, userName: 'Suresh Kumar', rating: 4, review: 'Corn pasta is delicious. Good portion size and reasonable price.', date: '2024-01-06', verified: true },
    { id: 13, vendorId: 8, userName: 'Deepika Nair', rating: 5, review: 'South Indian corn dishes are authentic. Corn dosa is excellent!', date: '2024-01-03', verified: true },
    { id: 14, vendorId: 8, userName: 'Manoj Rao', rating: 4, review: 'Corn upma is healthy and tasty. Good for breakfast.', date: '2024-01-01', verified: true },
    
    // Chennai Reviews
    { id: 15, vendorId: 9, userName: 'Lakshmi Venkat', rating: 5, review: 'Traditional Tamil corn is perfect! Authentic flavors.', date: '2024-01-02', verified: true },
    { id: 16, vendorId: 9, userName: 'Karthik Ram', rating: 4, review: 'Corn sambar is unique and delicious. Must try!', date: '2023-12-30', verified: true },
    { id: 17, vendorId: 10, userName: 'Divya Krishnan', rating: 5, review: 'Corn curry is amazing with rice. Great taste!', date: '2023-12-28', verified: true },
    { id: 18, vendorId: 10, userName: 'Ravi Chandran', rating: 4, review: 'Corn bonda is crispy and tasty. Good snack option.', date: '2023-12-25', verified: true },
    
    // Kolkata Reviews
    { id: 19, vendorId: 11, userName: 'Sourav Ganguly', rating: 5, review: 'Bengali bhutta is authentic! Perfect for evening snacks.', date: '2023-12-23', verified: true },
    { id: 20, vendorId: 11, userName: 'Rituparna Sen', rating: 4, review: 'Corn chop is delicious. Good quality ingredients.', date: '2023-12-20', verified: true },
    { id: 21, vendorId: 12, userName: 'Amitava Bose', rating: 5, review: 'Kolkata street corn is the best! Fast delivery.', date: '2023-12-18', verified: true },
    { id: 22, vendorId: 12, userName: 'Poulomi Das', rating: 4, review: 'Corn roll is tasty. Good packaging and service.', date: '2023-12-15', verified: true },
    
    // Pune Reviews
    { id: 23, vendorId: 13, userName: 'Rajesh Pawar', rating: 5, review: 'Pune special corn is unique! Must try for locals.', date: '2023-12-12', verified: true },
    { id: 24, vendorId: 13, userName: 'Sunita Kulkarni', rating: 4, review: 'Corn misal is spicy and delicious. Good portion.', date: '2023-12-10', verified: true },
    { id: 25, vendorId: 14, userName: 'Vikram Jadhav', rating: 5, review: 'Organic corn is premium quality. Worth the price!', date: '2023-12-08', verified: true },
    { id: 26, vendorId: 14, userName: 'Anjali Deshpande', rating: 4, review: 'Corn kulfi is refreshing. Perfect dessert!', date: '2023-12-05', verified: true }
];

// Initialize reviews
reviews = [...sampleReviews];

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, starting app...');
    
    // Initialize cart counter
    updateCartCount();
    
    // Initialize loading particles
    setTimeout(() => {
        createLoadingParticles();
    }, 500);
    
    // Hide loading screen after 1 second
    setTimeout(() => {
        console.log('Hiding loading screen...');
        hideLoadingScreen();
        renderTopVendors();
        loadVendors();
        loadCities();
    }, 1000);
});

// Hide loading screen
function hideLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        console.log('Loading screen found, hiding...');
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
            console.log('Loading screen hidden');
        }, 500);
    } else {
        console.log('Loading screen not found');
    }
}

// Load vendors
function loadVendors() {
    console.log('Loading vendors...');
    vendors = [...vendorsData];
    renderVendors();
}

// Render vendors
function renderVendors() {
    console.log('Rendering vendors...');
    const vendorsGrid = document.getElementById('vendorsGrid');
    if (!vendorsGrid) {
        console.log('Vendors grid not found');
        return;
    }

    if (vendors.length === 0) {
        vendorsGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: #666;">
                <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 1rem; color: #ddd;"></i>
                <h3>No vendors found</h3>
                <p>Try searching in a different city or check back later!</p>
            </div>
        `;
        return;
    }

    vendorsGrid.innerHTML = vendors.map(vendor => {
        const vendorReviews = reviews.filter(review => review.vendorId === vendor.id);
        const averageRating = vendorReviews.length > 0 
            ? (vendorReviews.reduce((sum, review) => sum + review.rating, 0) / vendorReviews.length).toFixed(1)
            : vendor.rating;
        const reviewCount = vendorReviews.length;
        
        return `
        <div class="vendor-card" onclick="showVendorDetails(${vendor.id})">
            <div class="vendor-image">
                <img src="${vendor.image}" alt="${vendor.name}" />
                <div class="vendor-badge">${vendor.location}</div>
            </div>
            <div class="vendor-header">
                <div class="vendor-avatar">
                    <i class="fas fa-seedling"></i>
                </div>
                <div class="vendor-info">
                    <h3>${vendor.name}</h3>
                    <div class="vendor-rating">
                        <div class="star-rating">
                            ${generateStarRating(averageRating)}
                        </div>
                        <span class="rating-number">${averageRating}</span>
                        <span class="review-count">(${reviewCount} reviews)</span>
                    </div>
                    <div class="vendor-location">
                        <i class="fas fa-map-marker-alt"></i>
                        ${vendor.location}
                    </div>
                    <div class="delivery-time">
                        <i class="fas fa-clock"></i>
                        ${vendor.deliveryTime}
                </div>
            </div>
                        </div>
            
            <div class="vendor-preview">
                <div class="menu-preview">
                    <span class="preview-label">Menu:</span>
                    <span class="preview-text">${vendor.menu.length} items available</span>
                    </div>
                <div class="click-hint">
                    <i class="fas fa-arrow-right"></i>
                    <span>Click to view details & order</span>
            </div>
        </div>
        </div>
        `;
    }).join('');
    
    console.log('Vendors rendered successfully');
}

// Load cities for location modal
function loadCities() {
    console.log('Loading cities...');
    const citiesList = document.getElementById('citiesList');
    if (!citiesList) {
        console.log('Cities list not found');
        return;
    }

    // Calculate actual vendor counts from the data
    const citiesData = [
        { name: 'Delhi', vendors: vendorsData.filter(v => v.location === 'Delhi').length },
        { name: 'Mumbai', vendors: vendorsData.filter(v => v.location === 'Mumbai').length },
        { name: 'Bangalore', vendors: vendorsData.filter(v => v.location === 'Bangalore').length },
        { name: 'Chennai', vendors: vendorsData.filter(v => v.location === 'Chennai').length },
        { name: 'Kolkata', vendors: vendorsData.filter(v => v.location === 'Kolkata').length },
        { name: 'Pune', vendors: vendorsData.filter(v => v.location === 'Pune').length }
    ];

    citiesList.innerHTML = citiesData.map(city => `
        <div class="city-item" onclick="selectCity('${city.name}')">
            <div class="city-name">${city.name}</div>
            <div class="city-vendors">${city.vendors} vendors</div>
        </div>
    `).join('');
    
    console.log('Cities loaded successfully');
}

// Search city function
function searchCity(cityName) {
    console.log('Searching city:', cityName);
    vendors = vendorsData.filter(vendor => 
        vendor.location.toLowerCase() === cityName.toLowerCase()
    );
    
    document.getElementById('currentLocation').textContent = cityName;
    currentLocation = cityName;
    
    // Add visual feedback for selected city
    highlightSelectedCity(cityName);
    
    // Show city filter info
    showCityFilterInfo(cityName, vendors.length);
    
    renderVendors();
    
    // Add scroll indicator if there are many vendors
    addScrollIndicator();
    
    // Scroll to vendors section
    const vendorsSection = document.getElementById('vendors');
    if (vendorsSection) {
        vendorsSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Highlight selected city card
function highlightSelectedCity(cityName) {
    // Remove previous selection
    document.querySelectorAll('.city-card').forEach(card => {
        card.classList.remove('city-selected');
    });
    
    // Add selection to clicked city
    document.querySelectorAll('.city-card').forEach(card => {
        const cityTitle = card.querySelector('h3').textContent;
        if (cityTitle === cityName) {
            card.classList.add('city-selected');
        }
    });
}

// Show city filter information
function showCityFilterInfo(cityName, vendorCount) {
    // Create or update city filter section
    let cityFilterSection = document.getElementById('cityFilterSection');
    if (!cityFilterSection) {
        cityFilterSection = document.createElement('section');
        cityFilterSection.id = 'cityFilterSection';
        cityFilterSection.className = 'city-filter';
        
        const container = document.createElement('div');
        container.className = 'container';
        
        const content = document.createElement('div');
        content.className = 'city-filter-content';
        
        const info = document.createElement('div');
        info.className = 'city-filter-info';
        info.innerHTML = `
            <h3>Corn Vendors in ${cityName}</h3>
            <div class="vendor-count">${vendorCount} vendors available</div>
        `;
        
        const clearBtn = document.createElement('button');
        clearBtn.className = 'clear-filter-btn';
        clearBtn.innerHTML = '<i class="fas fa-times"></i> Clear Filter';
        clearBtn.onclick = clearCityFilter;
        
        content.appendChild(info);
        content.appendChild(clearBtn);
        container.appendChild(content);
        cityFilterSection.appendChild(container);
        
        // Insert before vendors section
        const vendorsSection = document.getElementById('vendors');
        vendorsSection.parentNode.insertBefore(cityFilterSection, vendorsSection);
    } else {
        // Update existing filter info
        const info = cityFilterSection.querySelector('.city-filter-info');
        info.innerHTML = `
            <h3>Corn Vendors in ${cityName}</h3>
            <div class="vendor-count">${vendorCount} vendors available</div>
        `;
    }
}

// Clear city filter
function clearCityFilter() {
    vendors = [...vendorsData];
    currentLocation = 'Select Location';
    document.getElementById('currentLocation').textContent = currentLocation;
    
    // Remove city selection highlighting
    document.querySelectorAll('.city-card').forEach(card => {
        card.classList.remove('city-selected');
    });
    
    // Remove city filter section
    const cityFilterSection = document.getElementById('cityFilterSection');
    if (cityFilterSection) {
        cityFilterSection.remove();
    }
    
    renderVendors();
    addScrollIndicator();
}

// Add scroll indicator for vendors
function addScrollIndicator() {
    const vendorsGrid = document.getElementById('vendorsGrid');
    if (!vendorsGrid) return;
    
    // Remove existing indicator
    const existingIndicator = document.getElementById('scrollIndicator');
    if (existingIndicator) {
        existingIndicator.remove();
    }
    
    // Check if there are enough vendors to need scrolling
    const vendorCards = vendorsGrid.querySelectorAll('.vendor-card');
    if (vendorCards.length > 2) { // Show indicator if more than 2 vendors
        const indicator = document.createElement('div');
        indicator.id = 'scrollIndicator';
        indicator.innerHTML = `
            <div style="
                text-align: center;
                padding: 1rem;
                background: linear-gradient(135deg, #fff8e1, #fff3e0);
                border-radius: 10px;
                margin-top: 1rem;
                color: #ff8c00;
                font-weight: 600;
                animation: cornPulse 2s infinite;
            ">
                <i class="fas fa-chevron-down"></i> Scroll down to see more vendors <i class="fas fa-chevron-down"></i>
            </div>
        `;
        vendorsGrid.appendChild(indicator);
        
        // Auto-hide indicator after 3 seconds
        setTimeout(() => {
            if (indicator) {
                indicator.style.opacity = '0';
                setTimeout(() => {
                    if (indicator && indicator.parentNode) {
                        indicator.remove();
                    }
                }, 500);
            }
        }, 3000);
    }
}

// Enhanced search vendors function
function searchVendors() {
    const searchInput = document.getElementById('searchInput');
    const query = searchInput.value.toLowerCase().trim();
    
    if (query === '') {
        vendors = [...vendorsData];
    } else {
        vendors = vendorsData.filter(vendor => {
            // Search in vendor name
            const vendorNameMatch = vendor.name.toLowerCase().includes(query);
            
            // Search in vendor location
            const locationMatch = vendor.location.toLowerCase().includes(query);
            
            // Search in menu items
            const menuMatch = vendor.menu.some(item => 
                item.name.toLowerCase().includes(query) ||
                item.description.toLowerCase().includes(query)
            );
            
            // Search in reviews
            const reviewMatch = reviews.some(review => 
                review.vendorId === vendor.id && 
                (review.review.toLowerCase().includes(query) || 
                 review.userName.toLowerCase().includes(query))
            );
            
            return vendorNameMatch || locationMatch || menuMatch || reviewMatch;
        });
    }
    
    // Show search results info
    showSearchResults(query, vendors.length);
    
    renderVendors();
    addScrollIndicator();
}

// Show search results information
function showSearchResults(query, resultCount) {
    // Remove existing search results section
    const existingSection = document.getElementById('searchResultsSection');
    if (existingSection) {
        existingSection.remove();
    }
    
    if (query === '') return;
    
    // Create search results section
    const searchSection = document.createElement('section');
    searchSection.id = 'searchResultsSection';
    searchSection.className = 'city-filter';
    
    const container = document.createElement('div');
    container.className = 'container';
    
    const content = document.createElement('div');
    content.className = 'city-filter-content';
    
    const info = document.createElement('div');
    info.className = 'city-filter-info';
    info.innerHTML = `
        <h3>🔍 Search Results for "${query}"</h3>
        <div class="vendor-count">${resultCount} vendors found</div>
    `;
    
    const clearBtn = document.createElement('button');
    clearBtn.className = 'clear-filter-btn';
    clearBtn.innerHTML = '<i class="fas fa-times"></i> Clear Search';
    clearBtn.onclick = clearSearch;
    
    content.appendChild(info);
    content.appendChild(clearBtn);
    container.appendChild(content);
    searchSection.appendChild(container);
    
    // Insert before vendors section
    const vendorsSection = document.getElementById('vendors');
    vendorsSection.parentNode.insertBefore(searchSection, vendorsSection);
}

// Clear search function
function clearSearch() {
    const searchInput = document.getElementById('searchInput');
    searchInput.value = '';
    vendors = [...vendorsData];
    
    // Remove search results section
    const searchResultsSection = document.getElementById('searchResultsSection');
    if (searchResultsSection) {
        searchResultsSection.remove();
    }
    
    renderVendors();
    addScrollIndicator();
}

// Search by location or pincode
function searchByLocation() {
    const locationInput = document.getElementById('locationInput');
    const searchValue = locationInput.value.trim();
    
    if (searchValue === '') {
        vendors = [...vendorsData];
        currentLocation = 'Select Location';
        document.getElementById('currentLocation').textContent = currentLocation;
    } else {
        // Check if input is a pincode (6 digits)
        if (/^\d{6}$/.test(searchValue)) {
            searchByPincode(searchValue);
        } else {
            // Search by city name
            searchByCityName(searchValue);
        }
    }
    
    renderVendors();
    addScrollIndicator();
}

// Search by pincode
function searchByPincode(pincode) {
    console.log('Searching by pincode:', pincode);
    
    // Check if pincode exists in our mapping
    const city = pincodeMapping[pincode];
    if (!city) {
        showPincodeError('Pincode not found in our delivery area');
        return;
    }
    
    // Find vendors that deliver to this pincode
        vendors = vendorsData.filter(vendor => 
        vendor.pincodes && vendor.pincodes.includes(pincode)
    );
    
    if (vendors.length === 0) {
        showPincodeError(`No vendors deliver to pincode ${pincode} yet. Try nearby pincodes.`);
        return;
    }
    
    // Update location display
    currentLocation = `${city} (${pincode})`;
    document.getElementById('currentLocation').textContent = currentLocation;
    
    // Show pincode filter info
    showPincodeFilterInfo(pincode, city, vendors.length);
    
    // Clear any city selection
    document.querySelectorAll('.city-card').forEach(card => {
        card.classList.remove('city-selected');
    });
    
    // Scroll to vendors section
    const vendorsSection = document.getElementById('vendors');
    if (vendorsSection) {
        vendorsSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Search by city name
function searchByCityName(cityName) {
    console.log('Searching by city name:', cityName);
    
    vendors = vendorsData.filter(vendor => 
        vendor.location.toLowerCase().includes(cityName.toLowerCase())
    );
    
    if (vendors.length === 0) {
        showPincodeError('No vendors found in this city');
        return;
    }
    
    currentLocation = vendors[0].location;
    document.getElementById('currentLocation').textContent = currentLocation;
    
    // Show city filter info
    showCityFilterInfo(currentLocation, vendors.length);
    
    // Highlight selected city
    highlightSelectedCity(currentLocation);
}

// Show pincode error message
function showPincodeError(message) {
    // Remove existing error
    const existingError = document.getElementById('pincodeError');
    if (existingError) {
        existingError.remove();
    }
    
    // Create error message
    const errorDiv = document.createElement('div');
    errorDiv.id = 'pincodeError';
    errorDiv.style.cssText = `
        position: fixed;
        top: 100px;
        left: 50%;
        transform: translateX(-50%);
        background: #ff4444;
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        z-index: 3000;
        animation: slideIn 0.3s ease;
        box-shadow: 0 5px 15px rgba(255, 68, 68, 0.3);
        max-width: 400px;
        text-align: center;
    `;
    errorDiv.innerHTML = `<i class="fas fa-exclamation-triangle"></i> ${message}`;
    
    document.body.appendChild(errorDiv);
    
    // Auto-hide after 4 seconds
    setTimeout(() => {
        if (errorDiv) {
            errorDiv.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (errorDiv && errorDiv.parentNode) {
                    errorDiv.remove();
                }
            }, 300);
        }
    }, 4000);
}

// Show pincode filter information
function showPincodeFilterInfo(pincode, city, vendorCount) {
    // Remove existing filter sections
    const cityFilterSection = document.getElementById('cityFilterSection');
    const pincodeFilterSection = document.getElementById('pincodeFilterSection');
    if (cityFilterSection) cityFilterSection.remove();
    if (pincodeFilterSection) pincodeFilterSection.remove();
    
    // Create pincode filter section
    const filterSection = document.createElement('section');
    filterSection.id = 'pincodeFilterSection';
    filterSection.className = 'city-filter';
    
    const container = document.createElement('div');
    container.className = 'container';
    
    const content = document.createElement('div');
    content.className = 'city-filter-content';
    
    const info = document.createElement('div');
    info.className = 'city-filter-info';
    info.innerHTML = `
        <h3>🌽 Corn Vendors for Pincode ${pincode}</h3>
        <div class="vendor-count">${vendorCount} vendors deliver to ${city}</div>
    `;
    
    const clearBtn = document.createElement('button');
    clearBtn.className = 'clear-filter-btn';
    clearBtn.innerHTML = '<i class="fas fa-times"></i> Clear Pincode';
    clearBtn.onclick = clearPincodeFilter;
    
    content.appendChild(info);
    content.appendChild(clearBtn);
    container.appendChild(content);
    filterSection.appendChild(container);
    
    // Insert before vendors section
    const vendorsSection = document.getElementById('vendors');
    vendorsSection.parentNode.insertBefore(filterSection, vendorsSection);
}

// Clear pincode filter
function clearPincodeFilter() {
    vendors = [...vendorsData];
    currentLocation = 'Select Location';
    document.getElementById('currentLocation').textContent = currentLocation;
    document.getElementById('locationInput').value = '';
    
    // Remove filter sections
    const pincodeFilterSection = document.getElementById('pincodeFilterSection');
    const cityFilterSection = document.getElementById('cityFilterSection');
    if (pincodeFilterSection) pincodeFilterSection.remove();
    if (cityFilterSection) cityFilterSection.remove();
    
    // Remove city selection highlighting
    document.querySelectorAll('.city-card').forEach(card => {
        card.classList.remove('city-selected');
    });
    
    renderVendors();
    addScrollIndicator();
}

// Location modal functions
function openLocationModal() {
    document.getElementById('locationModal').style.display = 'block';
}

function closeLocationModal() {
    document.getElementById('locationModal').style.display = 'none';
}

function selectCity(cityName) {
    searchCity(cityName);
    closeLocationModal();
}

// Cart functions
function addToCart(vendorId, itemName, price) {
    // Find the vendor name
    const vendor = vendorsData.find(v => v.id === vendorId);
    const vendorName = vendor ? vendor.name : 'Unknown Vendor';
    
    // Check if item already exists in cart
    const existingItem = cart.find(item => 
        item.vendorId === vendorId && item.name === itemName
    );
    
    if (existingItem) {
        // Increment quantity if item already exists
        existingItem.quantity += 1;
        console.log(`Added another ${itemName}. Total quantity: ${existingItem.quantity}`);
    } else {
        // Add new item to cart
        cart.push({
            vendorId: vendorId,
            name: itemName,
            price: price,
            quantity: 1,
            vendorName: vendorName
        });
        console.log(`Added new item: ${itemName} from ${vendorName}`);
    }
    
    updateCartCount();
    showCartNotification(itemName, existingItem ? existingItem.quantity : 1);
}

function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    if (!cartCount) {
        console.log('Cart count element not found!');
        return;
    }
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    console.log('Cart updated:', totalItems, 'items');
    
    // Ensure cart counter is visible
    cartCount.style.display = 'flex';
    cartCount.style.visibility = 'visible';
    cartCount.style.opacity = '1';
    
    // Add animation when items are added
    if (totalItems > 0) {
        cartCount.style.animation = 'bounce 0.5s ease';
        setTimeout(() => {
            cartCount.style.animation = '';
        }, 500);
    }
    
    // Update cart icon color when items are present
    const cartIcon = document.querySelector('.cart-icon');
    if (cartIcon) {
        if (totalItems > 0) {
            cartIcon.style.color = '#ff8c00';
            cartCount.style.background = 'linear-gradient(135deg, #ffd700, #ff8c00)';
            cartCount.style.transform = 'scale(1.1)';
        } else {
            cartIcon.style.color = '#333';
            cartCount.style.background = 'linear-gradient(135deg, #ffd700, #ff8c00)';
            cartCount.style.transform = 'scale(1)';
        }
    }
}

function showCartNotification(itemName, quantity) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #ffd700, #ff8c00);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 15px;
        z-index: 3000;
        animation: slideIn 0.3s ease;
        box-shadow: 0 10px 30px rgba(255, 140, 0, 0.3);
        border: 2px solid #fff;
        font-weight: 600;
    `;
    
    const quantityText = quantity > 1 ? ` (Qty: ${quantity})` : '';
    notification.innerHTML = `<i class="fas fa-seedling"></i> 🌽 ${itemName} added to cart!${quantityText}`;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => {
        notification.remove();
        }, 300);
    }, 3000);
}

// Cart modal functions
function openCart() {
    document.getElementById('cartModal').style.display = 'block';
    renderCartItems();
}

function closeCart() {
    document.getElementById('cartModal').style.display = 'none';
}

function renderCartItems() {
    const cartItems = document.getElementById('cartItems');
    if (!cartItems) return;

    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #666; padding: 2rem;">Your cart is empty</p>';
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-vendor">Vendor ID: ${item.vendorId}</div>
            </div>
            <div class="cart-item-price">₹${item.price}</div>
            <div class="quantity-controls">
                <button onclick="updateQuantity(${item.vendorId}, '${item.name}', -1)">-</button>
                <span>${item.quantity}</span>
                <button onclick="updateQuantity(${item.vendorId}, '${item.name}', 1)">+</button>
            </div>
        </div>
    `).join('');

    updateCartTotal();
}

function updateQuantity(vendorId, itemName, change) {
    const item = cart.find(item => 
        item.vendorId === vendorId && item.name === itemName
    );
    
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            cart = cart.filter(cartItem => cartItem !== item);
        }
    }
    
    updateCartCount();
    renderCartItems();
}

function updateCartTotal() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const delivery = 30;
    const total = subtotal + delivery;
    
    document.getElementById('subtotal').textContent = `₹${subtotal}`;
    document.getElementById('delivery').textContent = `₹${delivery}`;
    document.getElementById('total').textContent = `₹${total}`;
}

// Checkout functions
function proceedToCheckout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    closeCart();
    openPaymentModal();
}

// Payment modal functions
function openPaymentModal() {
    document.getElementById('paymentModal').style.display = 'block';
}

function closePaymentModal() {
    document.getElementById('paymentModal').style.display = 'none';
}

function selectPayment(method) {
    document.querySelectorAll('.payment-method').forEach(el => {
        el.classList.remove('selected');
    });
    
    event.target.closest('.payment-method').classList.add('selected');
}

function processPayment() {
    const selectedMethod = document.querySelector('.payment-method.selected');
    if (!selectedMethod) {
        alert('Please select a payment method');
        return;
    }
    
    const payButton = document.querySelector('.pay-now-btn');
    payButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    payButton.disabled = true;
    
    setTimeout(() => {
        alert('Payment successful! Your order will be delivered soon.');
        cart = [];
        updateCartCount();
        closePaymentModal();
        payButton.innerHTML = '<i class="fas fa-lock"></i> Pay Now';
        payButton.disabled = false;
    }, 2000);
}

// Order from vendor
function orderFromVendor(vendorId) {
    const vendor = vendorsData.find(v => v.id === vendorId);
    if (vendor) {
        alert(`Ordering from ${vendor.name}...`);
    }
}

// Function to view cart contents
function viewCart() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    let cartContent = '🛒 Your Cart:\n\n';
    let totalPrice = 0;
    
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        totalPrice += itemTotal;
        cartContent += `${index + 1}. ${item.name}\n`;
        cartContent += `   From: ${item.vendorName}\n`;
        cartContent += `   Price: ₹${item.price} × ${item.quantity} = ₹${itemTotal}\n\n`;
    });
    
    cartContent += `Total: ₹${totalPrice}`;
    
    alert(cartContent);
}

// Function to increase quantity
function increaseQuantity(vendorId, itemName) {
    const item = cart.find(cartItem => 
        cartItem.vendorId === vendorId && cartItem.name === itemName
    );
    
    if (item) {
        item.quantity += 1;
        updateCartCount();
        showCartNotification(itemName, item.quantity);
    }
}

// Function to decrease quantity
function decreaseQuantity(vendorId, itemName) {
    const itemIndex = cart.findIndex(cartItem => 
        cartItem.vendorId === vendorId && cartItem.name === itemName
    );
    
    if (itemIndex !== -1) {
        const item = cart[itemIndex];
        item.quantity -= 1;
        
        if (item.quantity <= 0) {
            cart.splice(itemIndex, 1);
            updateCartCount();
            showCartNotification(`${itemName} removed from cart`, 0);
        } else {
            updateCartCount();
            showCartNotification(`${itemName} quantity updated`, item.quantity);
        }
    }
}

// Test function to add items to cart
function testAddToCart() {
    console.log('Testing cart functionality...');
    addToCart(1, 'Test Corn Item', 50);
    console.log('Cart after test:', cart);
}

// Test function for pincode search
function testPincode() {
    console.log('Testing pincode functionality...');
    const testPincodes = ['110001', '400001', '560001', '600001', '700001', '411001'];
    const randomPincode = testPincodes[Math.floor(Math.random() * testPincodes.length)];
    
    document.getElementById('locationInput').value = randomPincode;
    searchByLocation();
    console.log('Tested pincode:', randomPincode);
}

// Test function for search functionality
function testSearch() {
    console.log('Testing search functionality...');
    const testSearches = [
        'Rajdhani', 'Mumbai', 'Bhutta', 'Corn', 'Tech Park', 'Delhi', 'Amazing', 'Fresh'
    ];
    const randomSearch = testSearches[Math.floor(Math.random() * testSearches.length)];
    
    document.getElementById('searchInput').value = randomSearch;
    searchVendors();
    console.log('Tested search:', randomSearch);
}

// Scroll animations removed - elements appear immediately

// Enhanced loading animation
function createLoadingParticles() {
    const loadingScreen = document.getElementById('loadingScreen');
    if (!loadingScreen) return;

    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'loading-particle';
        particle.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: #ff8c00;
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: particleFloat ${2 + Math.random() * 3}s linear infinite;
            animation-delay: ${Math.random() * 2}s;
        `;
        loadingScreen.appendChild(particle);
    }
}


// Live Chat Functions
function toggleChat() {
    const chatWindow = document.getElementById('chatWindow');
    if (chatWindow) {
        chatWindow.classList.toggle('active');
    }
}

function sendMessage() {
    const chatInput = document.getElementById('chatInput');
    const chatMessages = document.getElementById('chatMessages');
    
    if (!chatInput || !chatMessages || !chatInput.value.trim()) return;
    
    const userMessage = chatInput.value.trim();
    chatInput.value = '';
    
    // Add user message
    addChatMessage(userMessage, 'user');
    
    // Simulate bot response
    setTimeout(() => {
        const botResponse = getBotResponse(userMessage);
        addChatMessage(botResponse, 'bot');
    }, 1000);
}

function askQuestion(question) {
    const chatInput = document.getElementById('chatInput');
    if (chatInput) {
        chatInput.value = question;
        sendMessage();
    }
}

function addChatMessage(message, sender) {
    const chatMessages = document.getElementById('chatMessages');
    if (!chatMessages) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${sender}-message`;
    
    if (sender === 'bot') {
        messageDiv.innerHTML = `
            <div class="message-avatar">🌽</div>
            <div class="message-content">
                <p>${message}</p>
                <span class="message-time">Just now</span>
            </div>
        `;
    } else {
        messageDiv.innerHTML = `
            <div class="message-content">
                <p>${message}</p>
                <span class="message-time">Just now</span>
            </div>
        `;
    }
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getBotResponse(message) {
    const responses = {
        'corn dishes': 'We have amazing corn dishes! 🌽 Grilled corn, corn soup, corn salad, and corn pizza. What would you like to try?',
        'delivery time': 'Our delivery is super fast! ⚡ Average delivery time is 25 minutes. We deliver fresh corn directly to your doorstep!',
        'offers': 'Great deals available! 🎉 Get 20% off on your first order and earn points with our loyalty program. Check out our special corn varieties!',
        'price': 'Our prices are very competitive! 💰 Sweet corn starts from ₹25, grilled corn from ₹40. No hidden charges, best prices guaranteed!',
        'location': 'We deliver across India! 🗺️ Currently serving 50+ cities. Enter your pincode to check availability in your area.',
        'quality': 'Premium quality guaranteed! ✨ We source directly from local farmers, ensuring the freshest corn delivered to you.',
        'payment': 'Multiple payment options! 💳 Accept UPI, cards, cash on delivery. Secure and convenient payment methods available.',
        'contact': 'Need help? 📞 Contact us at support@cornhub.com or use this chat. Our team is here 24/7 to assist you!'
    };
    
    const lowerMessage = message.toLowerCase();
    
    for (const [key, response] of Object.entries(responses)) {
        if (lowerMessage.includes(key)) {
            return response;
        }
    }
    
    return 'Thanks for your question! 🌽 I\'m here to help with corn orders, delivery, recipes, or any other queries. What would you like to know?';
}


// Recipe Functions
function openRecipe(recipeId) {
    const recipes = {
        'grilled-corn': {
            title: '🔥 Classic Grilled Corn',
            ingredients: ['4 fresh corn ears', '2 tbsp butter', '1 tsp chili powder', '1 tsp lime juice', 'Salt to taste'],
            instructions: [
                'Preheat grill to medium-high heat',
                'Remove husks and silk from corn',
                'Brush corn with melted butter',
                'Grill for 10-12 minutes, turning occasionally',
                'Sprinkle with chili powder and lime juice',
                'Serve hot and enjoy!'
            ]
        },
        'corn-soup': {
            title: '🥣 Creamy Corn Soup',
            ingredients: ['2 cups corn kernels', '1 onion', '2 cloves garlic', '1 cup vegetable stock', '1/2 cup cream', 'Salt and pepper'],
            instructions: [
                'Sauté onion and garlic until soft',
                'Add corn kernels and cook for 5 minutes',
                'Add vegetable stock and simmer for 15 minutes',
                'Blend until smooth',
                'Add cream and season with salt and pepper',
                'Garnish and serve warm'
            ]
        },
        'corn-fritters': {
            title: '🥞 Corn Fritters',
            ingredients: ['1 cup corn kernels', '1/2 cup flour', '1 egg', '1/4 cup milk', '2 tbsp butter', '1 tsp baking powder', 'Salt and pepper'],
            instructions: [
                'Mix flour, baking powder, salt, and pepper in a bowl',
                'Add egg and milk, whisk until smooth',
                'Fold in corn kernels',
                'Heat butter in a pan over medium heat',
                'Drop spoonfuls of batter and cook until golden',
                'Flip and cook the other side',
                'Serve hot with sour cream or maple syrup'
            ]
        },
        'corn-tacos': {
            title: '🌮 Corn Tacos',
            ingredients: ['8 taco shells', '2 cups corn kernels', '1 avocado', '1 tomato', '1/4 cup red onion', '1 lime', 'Cilantro', 'Sour cream'],
            instructions: [
                'Heat corn kernels in a pan with a little oil',
                'Season with salt, pepper, and lime juice',
                'Warm taco shells in the oven',
                'Dice avocado, tomato, and red onion',
                'Fill taco shells with corn mixture',
                'Top with avocado, tomato, and onion',
                'Garnish with cilantro and sour cream',
                'Serve immediately'
            ]
        }
    };
    
    const recipe = recipes[recipeId];
    if (recipe) {
        showRecipeModal(recipe);
    }
}

function showRecipeModal(recipe) {
    const modal = document.createElement('div');
    modal.className = 'recipe-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
    `;
    
    modal.innerHTML = `
        <div style="background: white; padding: 30px; border-radius: 20px; max-width: 600px; max-height: 80vh; overflow-y: auto;">
            <h2 style="color: #2c3e50; margin-bottom: 20px;">${recipe.title}</h2>
            <div style="margin-bottom: 20px;">
                <h3>Ingredients:</h3>
                <ul style="list-style: none; padding: 0;">
                    ${recipe.ingredients.map(ingredient => `<li style="padding: 5px 0;">• ${ingredient}</li>`).join('')}
                </ul>
            </div>
            <div style="margin-bottom: 20px;">
                <h3>Instructions:</h3>
                <ol style="padding-left: 20px;">
                    ${recipe.instructions.map(instruction => `<li style="padding: 5px 0;">${instruction}</li>`).join('')}
                </ol>
            </div>
            <button onclick="this.parentElement.parentElement.remove()" style="background: #ff8c00; color: white; border: none; padding: 12px 25px; border-radius: 25px; cursor: pointer;">
                Close Recipe
            </button>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function filterRecipes(category) {
    showNotification(`🔍 Filtering recipes by: ${category}`, 'info');
}

// App Download Functions
function downloadApp(platform) {
    if (platform === 'apple') {
        showNotification('🍎 Redirecting to App Store...', 'info');
    } else if (platform === 'google') {
        showNotification('📱 Redirecting to Google Play...', 'info');
    }
}

// Loyalty Program Functions
function viewLoyaltyDashboard() {
    showNotification('🎁 Opening loyalty dashboard...', 'info');
}

function referFriend() {
    showNotification('👥 Share referral link: https://cornhub.app/refer', 'info');
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    const colors = {
        'info': '#3498db',
        'success': '#27ae60',
        'warning': '#f39c12',
        'error': '#e74c3c'
    };
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${colors[type]};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        font-weight: 600;
        font-size: 1rem;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
        z-index: 10002;
        animation: slideIn 0.5s ease;
        max-width: 300px;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOut 0.5s ease forwards';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 500);
        }
    }, 3000);
}

// Search popular items function
function searchPopular(term) {
    if (/^\d{6}$/.test(term)) {
        // It's a pincode
        document.getElementById('locationInput').value = term;
        searchByLocation();
    } else {
        // It's a search term
        document.getElementById('searchInput').value = term;
        searchVendors();
    }
}

// Generate star rating HTML
function generateStarRating(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    let starsHTML = '';
    
    // Full stars
    for (let i = 0; i < fullStars; i++) {
        starsHTML += '<i class="fas fa-star"></i>';
    }
    
    // Half star
    if (hasHalfStar) {
        starsHTML += '<i class="fas fa-star-half-alt"></i>';
    }
    
    // Empty stars
    for (let i = 0; i < emptyStars; i++) {
        starsHTML += '<i class="far fa-star"></i>';
    }
    
    return starsHTML;
}

// Format date for display
function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) {
        return 'Yesterday';
    } else if (diffDays < 7) {
        return `${diffDays} days ago`;
    } else if (diffDays < 30) {
        const weeks = Math.floor(diffDays / 7);
        return `${weeks} week${weeks > 1 ? 's' : ''} ago`;
    } else {
        return date.toLocaleDateString();
    }
}

// Show review modal
function showReviewModal(vendorId) {
    const vendor = vendorsData.find(v => v.id === vendorId);
    if (!vendor) return;
    
    // Create modal HTML
    const modalHTML = `
        <div id="reviewModal" class="modal" style="display: block;">
            <div class="modal-content">
                <div class="modal-header">
                    <h2>Write a Review for ${vendor.name}</h2>
                    <span class="close" onclick="closeReviewModal()">&times;</span>
                </div>
                <div class="modal-body">
                    <form id="reviewForm" onsubmit="submitReview(event, ${vendorId})">
                        <div class="form-group">
                            <label>Your Name</label>
                            <input type="text" id="reviewerName" required placeholder="Enter your name">
                        </div>
                        
                        <div class="form-group">
                            <label>Rating</label>
                            <div class="rating-input">
                                <input type="radio" name="rating" value="5" id="star5">
                                <label for="star5"><i class="fas fa-star"></i></label>
                                <input type="radio" name="rating" value="4" id="star4">
                                <label for="star4"><i class="fas fa-star"></i></label>
                                <input type="radio" name="rating" value="3" id="star3">
                                <label for="star3"><i class="fas fa-star"></i></label>
                                <input type="radio" name="rating" value="2" id="star2">
                                <label for="star2"><i class="fas fa-star"></i></label>
                                <input type="radio" name="rating" value="1" id="star1">
                                <label for="star1"><i class="fas fa-star"></i></label>
                            </div>
                        </div>
                        
                        <div class="form-group">
                            <label>Your Review</label>
                            <textarea id="reviewText" required placeholder="Share your experience..." rows="4"></textarea>
                        </div>
                        
                        <button type="submit" class="submit-review-btn">
                            <i class="fas fa-paper-plane"></i> Submit Review
                        </button>
                    </form>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

// Close review modal
function closeReviewModal() {
    const modal = document.getElementById('reviewModal');
    if (modal) {
        modal.remove();
    }
}

// Submit review
function submitReview(event, vendorId) {
    event.preventDefault();
    
    const userName = document.getElementById('reviewerName').value;
    const rating = document.querySelector('input[name="rating"]:checked').value;
    const reviewText = document.getElementById('reviewText').value;
    
    const newReview = {
        id: reviews.length + 1,
        vendorId: vendorId,
        userName: userName,
        rating: parseInt(rating),
        review: reviewText,
        date: new Date().toISOString().split('T')[0],
        verified: true
    };
    
    reviews.push(newReview);
    
    // Show success message
    showReviewSuccess();
    
    // Close modal
    closeReviewModal();
    
    // Refresh vendor display
    renderVendors();
}

// Show review success message
function showReviewSuccess() {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #28a745, #20c997);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 15px;
        z-index: 3000;
        animation: slideIn 0.3s ease;
        box-shadow: 0 10px 30px rgba(40, 167, 69, 0.3);
        border: 2px solid #fff;
    `;
    notification.innerHTML = '<i class="fas fa-check-circle"></i> 🌽 Review submitted successfully!';
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Show all reviews modal
function showAllReviews(vendorId) {
    const vendor = vendorsData.find(v => v.id === vendorId);
    const vendorReviews = reviews.filter(review => review.vendorId === vendorId);
    
    if (!vendor || vendorReviews.length === 0) return;
    
    const modalHTML = `
        <div id="allReviewsModal" class="modal" style="display: block;">
            <div class="modal-content" style="max-width: 700px;">
                <div class="modal-header">
                    <h2>Reviews for ${vendor.name}</h2>
                    <span class="close" onclick="closeAllReviewsModal()">&times;</span>
                </div>
                <div class="modal-body">
                    <div class="reviews-list">
                        ${vendorReviews.map(review => `
                            <div class="review-item-detailed">
                                <div class="review-header">
                                    <div class="reviewer-info">
                                        <strong>${review.userName}</strong>
                                        ${review.verified ? '<span class="verified-badge"><i class="fas fa-check-circle"></i> Verified</span>' : ''}
                                    </div>
                                    <div class="review-rating">
                                        ${generateStarRating(review.rating)}
                                        <span class="review-date">${formatDate(review.date)}</span>
                                    </div>
                                </div>
                                <div class="review-text">${review.review}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

// Close all reviews modal
function closeAllReviewsModal() {
    const modal = document.getElementById('allReviewsModal');
    if (modal) {
        modal.remove();
    }
}

// Render top vendors for horizontal scroll
function renderTopVendors() {
    const vendorsScroll = document.getElementById('vendorsScroll');
    if (!vendorsScroll) return;
    
    // Get top 8 vendors (highest rated)
    const topVendors = [...vendorsData]
        .sort((a, b) => {
            const aReviews = reviews.filter(review => review.vendorId === a.id);
            const bReviews = reviews.filter(review => review.vendorId === b.id);
            const aRating = aReviews.length > 0 ? aReviews.reduce((sum, review) => sum + review.rating, 0) / aReviews.length : a.rating;
            const bRating = bReviews.length > 0 ? bReviews.reduce((sum, review) => sum + review.rating, 0) / bReviews.length : b.rating;
            return bRating - aRating;
        })
        .slice(0, 8);
    
    vendorsScroll.innerHTML = topVendors.map(vendor => {
        const vendorReviews = reviews.filter(review => review.vendorId === vendor.id);
        const averageRating = vendorReviews.length > 0 
            ? (vendorReviews.reduce((sum, review) => sum + review.rating, 0) / vendorReviews.length).toFixed(1)
            : vendor.rating;
        const reviewCount = vendorReviews.length;
        
        return `
            <div class="vendor-card-compact" onclick="showVendorDetails(${vendor.id})">
                <div class="vendor-card-header">
                    <div class="vendor-info">
                        <div class="vendor-avatar">
                            <i class="fas fa-seedling"></i>
                        </div>
                        <div>
                            <h3>${vendor.name}</h3>
                            <div class="vendor-rating">
                                <div class="star-rating">
                                    ${generateStarRating(averageRating)}
                                </div>
                                <span class="rating-number">${averageRating}</span>
                                <span class="review-count">(${reviewCount})</span>
                            </div>
                            <div class="vendor-location">
                                <i class="fas fa-map-marker-alt"></i>
                                ${vendor.location}
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="vendor-menu-compact">
                    <div class="menu-items-preview">
                        ${vendor.menu.slice(0, 3).map(item => `
                            <div class="menu-item-compact">
                                <div class="item-info">
                                    <div class="item-name">${item.name}</div>
                                </div>
                                <div class="item-price">₹${item.price}</div>
                            </div>
                        `).join('')}
                        ${vendor.menu.length > 3 ? `
                            <div class="menu-item-compact">
                                <div class="item-info">
                                    <div class="item-name" style="color: #666; font-style: italic;">+${vendor.menu.length - 3} more items</div>
                                </div>
                            </div>
                        ` : ''}
                    </div>
                </div>
                
                <div class="vendor-actions-compact">
                    <button class="view-menu-btn" onclick="event.stopPropagation(); showVendorMenu(${vendor.id})">
                        <i class="fas fa-utensils"></i> Menu
                    </button>
                    <button class="view-reviews-btn" onclick="event.stopPropagation(); showAllReviews(${vendor.id})">
                        <i class="fas fa-star"></i> Reviews
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// Scroll vendors horizontally
function scrollVendors(direction) {
    const scrollContainer = document.getElementById('vendorsScroll');
    if (!scrollContainer) return;
    
    const scrollAmount = 320; // Width of one card + gap
    
    if (direction === 'left') {
        scrollContainer.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    } else {
        scrollContainer.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
}

// Show vendor details (show individual vendor view)
function showVendorDetails(vendorId) {
    const vendor = vendorsData.find(v => v.id === vendorId);
    if (!vendor) return;
    
    // Hide vendors grid and show individual vendor view
    const vendorsGrid = document.getElementById('vendorsGrid');
    const vendorsContent = document.getElementById('vendorsContent');
    const backBtn = document.querySelector('.back-btn');
    
    if (vendorsGrid && vendorsContent && backBtn) {
        // Hide the grid
        vendorsGrid.style.display = 'none';
        
        // Show back button
        backBtn.style.display = 'flex';
        
        // Create and show individual vendor view
        showIndividualVendor(vendor, vendorsContent);
        
        // Scroll to vendors section
        const vendorsSection = document.getElementById('vendors');
        if (vendorsSection) {
            vendorsSection.scrollIntoView({ behavior: 'smooth' });
        }
    }
}

// Show individual vendor view
function showIndividualVendor(vendor, container) {
    const vendorReviews = reviews.filter(review => review.vendorId === vendor.id);
    const averageRating = vendorReviews.length > 0 
        ? (vendorReviews.reduce((sum, review) => sum + review.rating, 0) / vendorReviews.length).toFixed(1)
        : vendor.rating;
    const reviewCount = vendorReviews.length;
    
    const vendorDetailHTML = `
        <div class="vendor-detail-view" id="vendorDetailView">
            <div class="vendor-detail-card">
                <div class="vendor-detail-header">
                    <div class="vendor-header-image">
                        <img src="${vendor.image}" alt="${vendor.name}" />
                    </div>
                    <div class="vendor-header-info">
                        <h1>${vendor.name}</h1>
                        <div class="vendor-detail-info">
                            <div class="vendor-detail-info-item">
                                <i class="fas fa-map-marker-alt"></i>
                                <span>${vendor.location}</span>
                            </div>
                            <div class="vendor-detail-info-item">
                                <i class="fas fa-clock"></i>
                                <span>${vendor.deliveryTime}</span>
                            </div>
                            <div class="vendor-detail-info-item">
                                <i class="fas fa-star"></i>
                                <span>${averageRating} (${reviewCount} reviews)</span>
                            </div>
                        </div>
                        <div class="vendor-actions-header">
                            <button class="write-review-btn" onclick="showReviewModal(${vendor.id})">
                                <i class="fas fa-star"></i> Write Review
                            </button>
                            <button class="order-now-btn" onclick="orderFromVendor(${vendor.id})">
                                <i class="fas fa-shopping-cart"></i> Order Now
                            </button>
                        </div>
                    </div>
                </div>
                
                <div class="vendor-detail-body">
                    <div class="vendor-detail-menu">
                        <h3>🍽️ Complete Menu</h3>
                        <div class="menu-items-detailed">
                            ${vendor.menu.map(item => `
                                <div class="menu-item-detailed">
                                    <div class="item-header">
                                        <h4 class="item-name">${item.name}</h4>
                                        <div class="item-price">₹${item.price}</div>
                                    </div>
                                    <p class="item-description">${item.description}</p>
                                    <div class="item-actions">
                                        <button class="add-to-cart-detailed" onclick="addToCart(${vendor.id}, '${item.name}', ${item.price})">
                                            <i class="fas fa-plus"></i>
                                            Add to Cart
                                        </button>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    
                    ${vendorReviews.length > 0 ? `
                    <div class="vendor-detail-reviews">
                        <h3>⭐ Customer Reviews</h3>
                        <div class="reviews-list">
                            ${vendorReviews.map(review => `
                                <div class="review-item-detailed">
                                    <div class="review-header">
                                        <div class="reviewer-info">
                                            <strong>${review.userName}</strong>
                                            ${review.verified ? '<span class="verified-badge"><i class="fas fa-check-circle"></i> Verified</span>' : ''}
                                        </div>
                                        <div class="review-rating">
                                            ${generateStarRating(review.rating)}
                                            <span class="review-date">${formatDate(review.date)}</span>
                                        </div>
                                    </div>
                                    <div class="review-text">${review.review}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    ` : `
                    <div class="no-reviews">
                        <i class="fas fa-comment-slash"></i>
                        <h3>No reviews yet</h3>
                        <p>Be the first to review this vendor!</p>
                        <button class="write-first-review-btn" onclick="showReviewModal(${vendor.id})">
                            <i class="fas fa-star"></i> Write First Review
                        </button>
                    </div>
                    `}
                </div>
            </div>
        </div>
    `;
    
    container.innerHTML = vendorDetailHTML;
}

// Show all vendors (back to grid view)
function showAllVendors() {
    const vendorsGrid = document.getElementById('vendorsGrid');
    const vendorsContent = document.getElementById('vendorsContent');
    const backBtn = document.querySelector('.back-btn');
    
    if (vendorsGrid && vendorsContent && backBtn) {
        // Show the grid
        vendorsGrid.style.display = 'grid';
        
        // Hide back button
        backBtn.style.display = 'none';
        
        // Clear individual vendor view
        vendorsContent.innerHTML = '<div class="vendors-grid" id="vendorsGrid"></div>';
        
        // Re-render all vendors
        renderVendors();
    }
}

// Show vendor menu modal
function showVendorMenu(vendorId) {
    const vendor = vendorsData.find(v => v.id === vendorId);
    if (!vendor) return;
    
    const modalHTML = `
        <div id="menuModal" class="modal" style="display: block;">
            <div class="modal-content" style="max-width: 600px;">
                <div class="modal-header">
                    <h2>${vendor.name} - Menu</h2>
                    <span class="close" onclick="closeMenuModal()">&times;</span>
                </div>
                <div class="modal-body">
                    <div class="vendor-menu">
                        ${vendor.menu.map(item => `
                            <div class="menu-item">
                                <div class="menu-item-info">
                                    <div class="menu-item-name">${item.name}</div>
                                    <div class="menu-item-desc">${item.description}</div>
                                </div>
                                <div class="menu-item-price">₹${item.price}</div>
                                <button class="add-to-cart-btn" onclick="addToCart(${vendor.id}, '${item.name}', ${item.price})">
                                    <i class="fas fa-plus"></i>
                                </button>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

// Close menu modal
function closeMenuModal() {
    const modal = document.getElementById('menuModal');
    if (modal) {
        modal.remove();
    }
}

// Mobile menu toggle
function toggleMobileMenu() {
    console.log('Mobile menu toggled');
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    const locationInput = document.getElementById('locationInput');
    
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchVendors();
            }
        });
    }
    
    if (locationInput) {
        locationInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchByLocation();
            }
        });
    }
});

// Close modals when clicking outside
window.onclick = function(event) {
    const locationModal = document.getElementById('locationModal');
    const cartModal = document.getElementById('cartModal');
    const paymentModal = document.getElementById('paymentModal');
    
    if (event.target === locationModal) {
        closeLocationModal();
    }
    if (event.target === cartModal) {
        closeCart();
    }
    if (event.target === paymentModal) {
        closePaymentModal();
    }
}

// Add CSS animations and enhanced styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    @keyframes bounce {
        0%, 20%, 50%, 80%, 100% {
            transform: translateY(0) scale(1.1);
        }
        40% {
            transform: translateY(-10px) scale(1.2);
        }
        60% {
            transform: translateY(-5px) scale(1.15);
        }
    }
    
    @keyframes cornPulse {
        0% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.05);
        }
        100% {
            transform: scale(1);
        }
    }
    
    .vendor-image {
        position: relative;
        height: 200px;
        overflow: hidden;
        border-radius: 15px 15px 0 0;
        margin: -1.5rem -1.5rem 1rem -1.5rem;
    }
    
    .vendor-image img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.3s ease;
    }
    
    .vendor-card:hover .vendor-image img {
        transform: scale(1.05);
    }
    
    .vendor-badge {
        position: absolute;
        top: 10px;
        right: 10px;
        background: rgba(255, 215, 0, 0.9);
        color: white;
        padding: 0.25rem 0.75rem;
        border-radius: 15px;
        font-size: 0.8rem;
        font-weight: 600;
        backdrop-filter: blur(10px);
    }
    
    .delivery-time {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        color: #28a745;
        font-size: 0.9rem;
        margin-top: 0.5rem;
        font-weight: 500;
    }
    
    .delivery-time i {
        color: #28a745;
    }
    
    .add-to-cart-btn {
        background: linear-gradient(135deg, #ffd700, #ff8c00);
        color: white;
        border: none;
        padding: 0.5rem 1rem;
        border-radius: 20px;
        cursor: pointer;
        font-size: 0.9rem;
        transition: all 0.3s ease;
        position: relative;
        overflow: hidden;
    }
    
    .add-to-cart-btn:hover {
        background: linear-gradient(135deg, #ff8c00, #ffd700);
        transform: scale(1.05);
        box-shadow: 0 5px 15px rgba(255, 140, 0, 0.4);
    }
    
    .add-to-cart-btn:active {
        animation: cornPulse 0.3s ease;
    }
    
    .menu-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 1rem 0;
        border-bottom: 1px solid #f0f0f0;
        transition: background 0.3s ease;
        border-radius: 8px;
        margin: 0.25rem 0;
    }
    
    .menu-item:hover {
        background: rgba(255, 215, 0, 0.05);
        padding-left: 0.5rem;
        padding-right: 0.5rem;
    }
    
    .menu-item:last-child {
        border-bottom: none;
    }
    
    .cart-count {
        position: absolute;
        top: -5px;
        right: -5px;
        background: linear-gradient(135deg, #ffd700, #ff8c00);
        color: white;
        border-radius: 50%;
        width: 22px;
        height: 22px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 0.8rem;
        font-weight: 700;
        box-shadow: 0 2px 8px rgba(255, 140, 0, 0.3);
        transition: all 0.3s ease;
    }
    
    .city-selected {
        border: 3px solid #ff8c00 !important;
        transform: scale(1.02);
        box-shadow: 0 10px 25px rgba(255, 140, 0, 0.3);
        animation: cornPulse 0.5s ease;
    }
    
    .city-selected::before {
        content: '🌽';
        position: absolute;
        top: 10px;
        left: 10px;
        font-size: 1.5rem;
        z-index: 2;
    }
`;
document.head.appendChild(style);

// ===== MOBILE RESPONSIVENESS FUNCTIONS =====

// Mobile Menu Toggle
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    if (!mobileMenu) {
        createMobileMenu();
    } else {
        mobileMenu.style.display = mobileMenu.style.display === 'block' ? 'none' : 'block';
    }
}

// Create Mobile Menu
function createMobileMenu() {
    const mobileMenu = document.createElement('div');
    mobileMenu.id = 'mobileMenu';
    mobileMenu.className = 'mobile-menu';
    mobileMenu.innerHTML = `
        <div class="mobile-menu-overlay" onclick="toggleMobileMenu()"></div>
        <div class="mobile-menu-content">
            <div class="mobile-menu-header">
                <h3>🌽 CornHub</h3>
                <button class="mobile-menu-close" onclick="toggleMobileMenu()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="mobile-menu-body">
                <div class="mobile-menu-section">
                    <h4>📍 Location</h4>
                    <div class="mobile-location-selector" onclick="openLocationModal(); toggleMobileMenu();">
                        <i class="fas fa-map-marker-alt"></i>
                        <span id="mobileCurrentLocation">${currentLocation}</span>
                    </div>
                </div>
                
                <div class="mobile-menu-section">
                    <h4>🛒 Quick Actions</h4>
                    <div class="mobile-menu-actions">
                        <button class="mobile-menu-btn" onclick="viewCart(); toggleMobileMenu();">
                            <i class="fas fa-shopping-cart"></i>
                            <span>View Cart (<span id="mobileCartCount">${cartCount}</span>)</span>
                        </button>
                        <button class="mobile-menu-btn" onclick="toggleChat(); toggleMobileMenu();">
                            <i class="fas fa-comments"></i>
                            <span>Live Chat</span>
                        </button>
                    </div>
                </div>
                
                <div class="mobile-menu-section">
                    <h4>🔍 Popular Searches</h4>
                    <div class="mobile-search-tags">
                        <span class="mobile-search-tag" onclick="searchPopular('grilled corn'); toggleMobileMenu();">🔥 Grilled Corn</span>
                        <span class="mobile-search-tag" onclick="searchPopular('corn soup'); toggleMobileMenu();">🥣 Corn Soup</span>
                        <span class="mobile-search-tag" onclick="searchPopular('corn salad'); toggleMobileMenu();">🥗 Corn Salad</span>
                        <span class="mobile-search-tag" onclick="searchPopular('organic corn'); toggleMobileMenu();">🌱 Organic Corn</span>
                    </div>
                </div>
                
                <div class="mobile-menu-section">
                    <h4>🏙️ Top Cities</h4>
                    <div class="mobile-cities">
                        <button class="mobile-city-btn" onclick="searchCity('Delhi'); toggleMobileMenu();">Delhi</button>
                        <button class="mobile-city-btn" onclick="searchCity('Mumbai'); toggleMobileMenu();">Mumbai</button>
                        <button class="mobile-city-btn" onclick="searchCity('Bangalore'); toggleMobileMenu();">Bangalore</button>
                        <button class="mobile-city-btn" onclick="searchCity('Chennai'); toggleMobileMenu();">Chennai</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Add mobile menu styles
    const mobileMenuStyles = document.createElement('style');
    mobileMenuStyles.textContent = `
        .mobile-menu {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 10000;
            display: none;
        }
        
        .mobile-menu-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            backdrop-filter: blur(5px);
        }
        
        .mobile-menu-content {
            position: absolute;
            top: 0;
            right: 0;
            width: 85%;
            max-width: 350px;
            height: 100%;
            background: white;
            box-shadow: -5px 0 25px rgba(0, 0, 0, 0.2);
            overflow-y: auto;
            transform: translateX(100%);
            transition: transform 0.3s ease;
        }
        
        .mobile-menu.show .mobile-menu-content {
            transform: translateX(0);
        }
        
        .mobile-menu-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1rem;
            background: linear-gradient(135deg, #ff8c00, #ffd700);
            color: white;
        }
        
        .mobile-menu-header h3 {
            margin: 0;
            font-size: 1.2rem;
        }
        
        .mobile-menu-close {
            background: none;
            border: none;
            color: white;
            font-size: 1.2rem;
            cursor: pointer;
            padding: 0.5rem;
            border-radius: 50%;
            transition: background 0.3s ease;
        }
        
        .mobile-menu-close:hover {
            background: rgba(255, 255, 255, 0.2);
        }
        
        .mobile-menu-body {
            padding: 1rem;
        }
        
        .mobile-menu-section {
            margin-bottom: 2rem;
        }
        
        .mobile-menu-section h4 {
            color: #2c3e50;
            margin-bottom: 1rem;
            font-size: 1rem;
            font-weight: 600;
            border-bottom: 2px solid #ff8c00;
            padding-bottom: 0.5rem;
        }
        
        .mobile-location-selector {
            display: flex;
            align-items: center;
            gap: 0.75rem;
            padding: 1rem;
            background: #f8f9fa;
            border-radius: 10px;
            cursor: pointer;
            transition: background 0.3s ease;
            border: 2px solid transparent;
        }
        
        .mobile-location-selector:hover {
            background: #e9ecef;
            border-color: #ff8c00;
        }
        
        .mobile-location-selector i {
            color: #ff8c00;
            font-size: 1.1rem;
        }
        
        .mobile-menu-actions {
            display: flex;
            flex-direction: column;
            gap: 0.75rem;
        }
        
        .mobile-menu-btn {
            display: flex;
            align-items: center;
            gap: 0.75rem;
            padding: 1rem;
            background: white;
            border: 2px solid #e9ecef;
            border-radius: 10px;
            cursor: pointer;
            transition: all 0.3s ease;
            text-align: left;
            width: 100%;
        }
        
        .mobile-menu-btn:hover {
            background: #ff8c00;
            color: white;
            border-color: #ff8c00;
            transform: translateY(-2px);
            box-shadow: 0 4px 15px rgba(255, 140, 0, 0.3);
        }
        
        .mobile-menu-btn i {
            font-size: 1.1rem;
            width: 20px;
            text-align: center;
        }
        
        .mobile-search-tags {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
        }
        
        .mobile-search-tag {
            padding: 0.5rem 0.75rem;
            background: #f8f9fa;
            border: 2px solid #e9ecef;
            border-radius: 20px;
            font-size: 0.85rem;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .mobile-search-tag:hover {
            background: #ff8c00;
            color: white;
            border-color: #ff8c00;
        }
        
        .mobile-cities {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 0.75rem;
        }
        
        .mobile-city-btn {
            padding: 0.75rem;
            background: white;
            border: 2px solid #e9ecef;
            border-radius: 10px;
            cursor: pointer;
            transition: all 0.3s ease;
            font-size: 0.9rem;
            font-weight: 500;
        }
        
        .mobile-city-btn:hover {
            background: #ff8c00;
            color: white;
            border-color: #ff8c00;
            transform: translateY(-2px);
        }
        
        @media (min-width: 768px) {
            .mobile-menu {
                display: none !important;
            }
        }
    `;
    document.head.appendChild(mobileMenuStyles);
    
    document.body.appendChild(mobileMenu);
    
    // Show with animation
    setTimeout(() => {
        mobileMenu.classList.add('show');
    }, 10);
    
    // Update cart count in mobile menu
    updateMobileCartCount();
}

// Update Mobile Cart Count
function updateMobileCartCount() {
    const mobileCartCount = document.getElementById('mobileCartCount');
    if (mobileCartCount) {
        mobileCartCount.textContent = cartCount;
    }
}

// Enhanced Search Popular Function (mobile-friendly)
function searchPopular(term) {
    document.getElementById('searchInput').value = term;
    searchVendors();
    
    // Close mobile menu if open
    const mobileMenu = document.getElementById('mobileMenu');
    if (mobileMenu && mobileMenu.style.display === 'block') {
        toggleMobileMenu();
    }
}

// Touch-friendly vendor card interactions
function addTouchSupport() {
    // Add touch event listeners for better mobile interaction
    document.addEventListener('touchstart', function(e) {
        if (e.target.closest('.vendor-card')) {
            e.target.closest('.vendor-card').style.transform = 'scale(0.98)';
        }
    });
    
    document.addEventListener('touchend', function(e) {
        if (e.target.closest('.vendor-card')) {
            e.target.closest('.vendor-card').style.transform = 'scale(1)';
        }
    });
}

// Initialize mobile features
document.addEventListener('DOMContentLoaded', function() {
    // Add touch support
    addTouchSupport();
    
    // Update mobile cart count when cart changes
    const originalUpdateCartCount = updateCartCount;
    updateCartCount = function() {
        originalUpdateCartCount();
        updateMobileCartCount();
    };
    
    // Update mobile location when location changes
    const originalSetLocation = function(location) {
        currentLocation = location;
        document.getElementById('currentLocation').textContent = location;
        const mobileLocation = document.getElementById('mobileCurrentLocation');
        if (mobileLocation) {
            mobileLocation.textContent = location;
        }
    };
    
    console.log('📱 Mobile responsiveness features loaded!');
});

// Toggle Mobile Sections
function toggleMobileSections() {
    const hiddenSections = document.querySelectorAll('.loyalty-program, .sustainability, .mobile-app-section');
    const showMoreBtn = document.querySelector('.show-more-btn');
    
    hiddenSections.forEach(section => {
        if (section.style.display === 'none' || !section.style.display) {
            section.style.display = 'block';
            showMoreBtn.innerHTML = '<i class="fas fa-chevron-up"></i> Show Less';
        } else {
            section.style.display = 'none';
            showMoreBtn.innerHTML = '<i class="fas fa-chevron-down"></i> Show More Features';
        }
    });
}


// Scroll Main Vendors (for mobile horizontal scroll)
function scrollMainVendors(direction) {
    const vendorsGrid = document.getElementById('vendorsGrid');
    if (!vendorsGrid) return;
    
    const scrollAmount = 320; // Width of one vendor card + gap
    
    if (direction === 'left') {
        vendorsGrid.scrollBy({
            left: -scrollAmount,
            behavior: 'smooth'
        });
    } else {
        vendorsGrid.scrollBy({
            left: scrollAmount,
            behavior: 'smooth'
        });
    }
}
