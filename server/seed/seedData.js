import User from '../models/User.js';
import Hall from '../models/Hall.js';
import Availability from '../models/Availability.js';
import Booking from '../models/Booking.js';
import Provider from '../models/Provider.js';
import Service from '../models/Service.js';
import Enquiry from '../models/Enquiry.js';
import Report from '../models/Report.js';

export const seedDatabaseIfEmpty = async () => {
  try {
    const userCount = await User.count();
    if (userCount > 0) {
      return;
    }

    console.log('🌱 Seeding CommunityConnect rural Karnataka demo data...');

    // 1. Create Demo Users for all 4 roles
    const ravi = await User.create({
      name: 'Ravi Naik',
      email: 'ravi@communityconnect.in',
      password: 'password123',
      role: 'customer',
      phone: '+91 98450 11223',
      village: 'Haliyal',
      taluk: 'Haliyal',
      district: 'Uttara Kannada',
      city: 'Haliyal',
      state: 'Karnataka',
      isVerified: true
    });

    const owner1 = await User.create({
      name: 'Suresh Hegde',
      email: 'owner@communityconnect.in',
      password: 'password123',
      role: 'hall_owner',
      phone: '+91 98451 22334',
      village: 'Haliyal',
      taluk: 'Haliyal',
      district: 'Uttara Kannada',
      city: 'Haliyal',
      state: 'Karnataka',
      isVerified: true
    });

    const owner2 = await User.create({
      name: 'Manjunath Patil',
      email: 'manjunath.owner@communityconnect.in',
      password: 'password123',
      role: 'hall_owner',
      phone: '+91 98452 33445',
      village: 'Dharwad',
      taluk: 'Dharwad',
      district: 'Dharwad',
      city: 'Dharwad',
      state: 'Karnataka',
      isVerified: true
    });

    const admin = await User.create({
      name: 'Kiran Deshpande (Admin)',
      email: 'admin@communityconnect.in',
      password: 'password123',
      role: 'admin',
      phone: '+91 99000 10001',
      village: 'Haliyal',
      taluk: 'Haliyal',
      district: 'Uttara Kannada',
      city: 'Haliyal',
      state: 'Karnataka',
      isVerified: true
    });

    // Service Provider Users
    const spUsers = await Promise.all([
      User.create({
        name: 'Annapurna Gowda',
        email: 'catering@communityconnect.in',
        password: 'password123',
        role: 'service_provider',
        phone: '+91 98453 44551',
        village: 'Haliyal',
        taluk: 'Haliyal',
        district: 'Uttara Kannada',
        city: 'Haliyal',
        isVerified: true
      }),
      User.create({
        name: 'Ramesh Kulkarni',
        email: 'kulkarni.caterers@communityconnect.in',
        password: 'password123',
        role: 'service_provider',
        phone: '+91 98453 44552',
        village: 'Dharwad',
        taluk: 'Dharwad',
        district: 'Dharwad',
        city: 'Dharwad',
        isVerified: true
      }),
      User.create({
        name: 'Shankar Pujari',
        email: 'decor@communityconnect.in',
        password: 'password123',
        role: 'service_provider',
        phone: '+91 98454 55661',
        village: 'Dandeli',
        taluk: 'Dandeli',
        district: 'Uttara Kannada',
        city: 'Dandeli',
        isVerified: true
      }),
      User.create({
        name: 'Basavaraj Savant',
        email: 'transport@communityconnect.in',
        password: 'password123',
        role: 'service_provider',
        phone: '+91 98455 66771',
        village: 'Haliyal',
        taluk: 'Haliyal',
        district: 'Uttara Kannada',
        city: 'Haliyal',
        isVerified: true
      }),
      User.create({
        name: 'Prakash Vernekar',
        email: 'vernekar.services@communityconnect.in',
        password: 'password123',
        role: 'service_provider',
        phone: '+91 98456 77881',
        village: 'Kesrolli',
        taluk: 'Haliyal',
        district: 'Uttara Kannada',
        city: 'Kesrolli',
        isVerified: true
      }),
      User.create({
        name: 'Lakshmi Bhat',
        email: 'lakshmi.catering@communityconnect.in',
        password: 'password123',
        role: 'service_provider',
        phone: '+91 98457 88991',
        village: 'Dandeli',
        taluk: 'Dandeli',
        district: 'Uttara Kannada',
        city: 'Dandeli',
        isVerified: true
      }),
      User.create({
        name: 'Ganesh Shetty',
        email: 'shetty.travels@communityconnect.in',
        password: 'password123',
        role: 'service_provider',
        phone: '+91 98458 99001',
        village: 'Dharwad',
        taluk: 'Dharwad',
        district: 'Dharwad',
        city: 'Dharwad',
        isVerified: true
      }),
      User.create({
        name: 'Mahesh Naik',
        email: 'mahesh.decor@communityconnect.in',
        password: 'password123',
        role: 'service_provider',
        phone: '+91 98459 10101',
        village: 'Uttara Kannada',
        taluk: 'Sirsi',
        district: 'Uttara Kannada',
        city: 'Sirsi',
        isVerified: true
      }),
      User.create({
        name: 'Vinayak Transport',
        email: 'vinayak.transport@communityconnect.in',
        password: 'password123',
        role: 'service_provider',
        phone: '+91 98459 20202',
        village: 'Kesrolli',
        taluk: 'Haliyal',
        district: 'Uttara Kannada',
        city: 'Kesrolli',
        isVerified: true
      })
    ]);

    // 2. Create 6+ Sample Community Halls across Rural Karnataka
    const halls = await Hall.bulkCreate([
      {
        name: 'Sri Veerabhadreshwara Samudaya Bhavana',
        description: 'Spacious traditional community hall in the heart of Haliyal with a large dining hall, dedicated kitchen wing, bridal & groom rooms, and ample open parking for village weddings and family ceremonies.',
        address: 'Main Bazaar Road, Near Bus Stand, Haliyal',
        village: 'Haliyal',
        city: 'Haliyal',
        taluk: 'Haliyal',
        district: 'Uttara Kannada',
        state: 'Karnataka',
        zipCode: '581329',
        capacity: 600,
        price: 28000,
        pricePerHour: 3500,
        images: [
          'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1000&q=80'
        ],
        amenities: ['Dining Hall (300 seats)', 'Generator Backup', 'Parking for 80 Vehicles', 'Kitchen & Water Supply', '2 Dressing Rooms'],
        parking: true,
        catering: true,
        decoration: true,
        audioVisual: true,
        wifi: false,
        airConditioning: false,
        generatorBackup: true,
        diningHall: true,
        vendorId: owner1.id,
        isVerified: true,
        verificationStatus: 'approved',
        isSample: true
      },
      {
        name: 'Haliyal Grama Panchayat Kalyan Mantapa',
        description: 'Affordable, clean community hall ideal for rural weddings, naming ceremonies, and community gatherings in Haliyal. Transparent fixed-rate pricing with zero hidden charges.',
        address: 'Karwar Road, Haliyal',
        village: 'Haliyal',
        city: 'Haliyal',
        taluk: 'Haliyal',
        district: 'Uttara Kannada',
        state: 'Karnataka',
        zipCode: '581329',
        capacity: 400,
        price: 18500,
        pricePerHour: 2200,
        images: [
          'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&w=1000&q=80'
        ],
        amenities: ['Open Stage', 'Separate Dining Area', 'Tractor & Bus Parking', 'Power Backup'],
        parking: true,
        catering: false,
        decoration: true,
        audioVisual: true,
        wifi: false,
        airConditioning: false,
        generatorBackup: true,
        diningHall: true,
        vendorId: owner1.id,
        isVerified: true,
        verificationStatus: 'approved',
        isSample: true
      },
      {
        name: 'Kesrolli Grama Samudaya Bhavana',
        description: 'Peaceful village community hall surrounded by greenery in Kesrolli. Well-suited for traditional Uttara Kannada weddings, engagements, and cultural gatherings.',
        address: 'Temple Road, Kesrolli Village',
        village: 'Kesrolli',
        city: 'Kesrolli',
        taluk: 'Haliyal',
        district: 'Uttara Kannada',
        state: 'Karnataka',
        zipCode: '581329',
        capacity: 350,
        price: 15000,
        pricePerHour: 1800,
        images: [
          'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=80'
        ],
        amenities: ['Traditional Mandap Stage', 'Borewell & Filtered Water', 'Parking Space', 'Kitchen Vessels Included'],
        parking: true,
        catering: false,
        decoration: false,
        audioVisual: false,
        wifi: false,
        airConditioning: false,
        generatorBackup: true,
        diningHall: true,
        vendorId: owner1.id,
        isVerified: true,
        verificationStatus: 'approved',
        isSample: true
      },
      {
        name: 'Kali Riverfront Community Convention Hall',
        description: 'Modern AC & non-AC hall option in Dandeli with spacious lawn, stage lighting, and easy highway access for guests travelling from Haliyal and Karwar.',
        address: 'JN Road, Dandeli',
        village: 'Dandeli',
        city: 'Dandeli',
        taluk: 'Dandeli',
        district: 'Uttara Kannada',
        state: 'Karnataka',
        zipCode: '581325',
        capacity: 800,
        price: 45000,
        pricePerHour: 5000,
        images: [
          'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80'
        ],
        amenities: ['Air Conditioned Hall', 'Lawn & Pandal Space', '4 Guest Rooms', 'Sound System', 'CCTV & Parking'],
        parking: true,
        catering: true,
        decoration: true,
        audioVisual: true,
        wifi: true,
        airConditioning: true,
        generatorBackup: true,
        diningHall: true,
        vendorId: owner2.id,
        isVerified: true,
        verificationStatus: 'approved',
        isSample: true
      },
      {
        name: 'Sahyadri Heritage Mandapam',
        description: 'Large wedding and community hall in Dharwad with modern kitchen facilities, wheelchair access, and separate buffet dining hall.',
        address: 'Kalghatgi Road, Dharwad',
        village: 'Dharwad',
        city: 'Dharwad',
        taluk: 'Dharwad',
        district: 'Dharwad',
        state: 'Karnataka',
        zipCode: '580001',
        capacity: 900,
        price: 55000,
        pricePerHour: 6000,
        images: [
          'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1000&q=80'
        ],
        amenities: ['AC Banquet', '500-seat Dining Hall', 'VIP Rooms', 'Valet & Bus Parking', 'Generator Backup'],
        parking: true,
        catering: true,
        decoration: true,
        audioVisual: true,
        wifi: true,
        airConditioning: true,
        generatorBackup: true,
        diningHall: true,
        vendorId: owner2.id,
        isVerified: true,
        verificationStatus: 'approved',
        isSample: true
      },
      {
        name: 'Uttara Kannada Janapada Bhavana',
        description: 'Newly listed community hall in Uttara Kannada offering budget-friendly rates for rural families, self-help group meetings, and village festivals.',
        address: 'Panchayat Cross, Uttara Kannada',
        village: 'Uttara Kannada',
        city: 'Sirsi',
        taluk: 'Sirsi',
        district: 'Uttara Kannada',
        state: 'Karnataka',
        zipCode: '581401',
        capacity: 450,
        price: 22000,
        pricePerHour: 2500,
        images: [
          'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1000&q=80'
        ],
        amenities: ['Stage & Sound', 'Dining Hall', 'Parking', 'Drinking Water'],
        parking: true,
        catering: false,
        decoration: true,
        audioVisual: true,
        wifi: false,
        airConditioning: false,
        generatorBackup: true,
        diningHall: true,
        vendorId: owner1.id,
        isVerified: false,
        verificationStatus: 'pending',
        isSample: true
      }
    ]);

    // 3. Create Sample Providers (5 Catering, 4 Decoration, 5 Transportation)
    // Note: Some providers support multiple categories as required!
    const providers = await Provider.bulkCreate([
      // Catering Providers (5+)
      {
        userId: spUsers[0].id,
        businessName: 'Annapurna Rural Caterers',
        description: 'Authentic North Karnataka & Malenadu wedding feasts with transparent per-plate pricing, hygienic cooking, and banana-leaf service.',
        categories: ['catering'],
        village: 'Haliyal',
        city: 'Haliyal',
        taluk: 'Haliyal',
        district: 'Uttara Kannada',
        phone: '+91 98453 44551',
        email: 'catering@communityconnect.in',
        whatsapp: '+91 98453 44551',
        yearsExperience: 12,
        isVerified: true,
        verificationStatus: 'approved',
        rating: 4.8,
        isSample: true
      },
      {
        userId: spUsers[1].id,
        businessName: 'Kulkarni Brahmin & Veg Caterers',
        description: 'Pure vegetarian traditional wedding sadhya, Jolada Rotti oota, Holige, and sweet counters across Dharwad & Haliyal.',
        categories: ['catering'],
        village: 'Dharwad',
        city: 'Dharwad',
        taluk: 'Dharwad',
        district: 'Dharwad',
        phone: '+91 98453 44552',
        email: 'kulkarni.caterers@communityconnect.in',
        whatsapp: '+91 98453 44552',
        yearsExperience: 15,
        isVerified: true,
        verificationStatus: 'approved',
        rating: 4.9,
        isSample: true
      },
      {
        userId: spUsers[5].id,
        businessName: 'Lakshmi Coastal & Rural Kitchen',
        description: 'Specialists in both vegetarian and non-vegetarian (chicken/mutton) village wedding meals and evening snacks.',
        categories: ['catering'],
        village: 'Dandeli',
        city: 'Dandeli',
        taluk: 'Dandeli',
        district: 'Uttara Kannada',
        phone: '+91 98457 88991',
        email: 'lakshmi.catering@communityconnect.in',
        whatsapp: '+91 98457 88991',
        yearsExperience: 8,
        isVerified: true,
        verificationStatus: 'approved',
        rating: 4.6,
        isSample: true
      },
      {
        userId: spUsers[4].id,
        businessName: 'Vernekar Event & Catering Co.',
        description: 'Multi-service rural provider offering both village catering and traditional pandal decoration in Kesrolli & Haliyal.',
        categories: ['catering', 'decoration'],
        village: 'Kesrolli',
        city: 'Kesrolli',
        taluk: 'Haliyal',
        district: 'Uttara Kannada',
        phone: '+91 98456 77881',
        email: 'vernekar.services@communityconnect.in',
        whatsapp: '+91 98456 77881',
        yearsExperience: 10,
        isVerified: true,
        verificationStatus: 'approved',
        rating: 4.7,
        isSample: true
      },
      {
        userId: spUsers[2].id,
        businessName: 'Malenadu Pandal & Decor',
        description: 'Complete stage decoration, waterproof German pandals, marigold & jasmine mandaps, and LED lighting for rural events.',
        categories: ['decoration', 'catering'],
        village: 'Dandeli',
        city: 'Dandeli',
        taluk: 'Dandeli',
        district: 'Uttara Kannada',
        phone: '+91 98454 55661',
        email: 'decor@communityconnect.in',
        whatsapp: '+91 98454 55661',
        yearsExperience: 9,
        isVerified: true,
        verificationStatus: 'approved',
        rating: 4.8,
        isSample: true
      },
      // Decoration Providers (additional)
      {
        userId: spUsers[7].id,
        businessName: 'Sahyadri Floral & Mandap Works',
        description: 'Fresh flower mandap decoration, entrance arches, and traditional brass lamp setups for Uttara Kannada weddings.',
        categories: ['decoration'],
        village: 'Uttara Kannada',
        city: 'Sirsi',
        taluk: 'Sirsi',
        district: 'Uttara Kannada',
        phone: '+91 98459 10101',
        email: 'mahesh.decor@communityconnect.in',
        whatsapp: '+91 98459 10101',
        yearsExperience: 7,
        isVerified: false,
        verificationStatus: 'pending',
        rating: 4.5,
        isSample: true
      },
      // Transportation Providers
      {
        userId: spUsers[3].id,
        businessName: 'Savant Rural Travels & Buses',
        description: 'Reliable 32-seater & 45-seater buses, Tempo Travellers, and wedding cars for guest pickup across Haliyal, Kesrolli, and Dandeli.',
        categories: ['transportation'],
        village: 'Haliyal',
        city: 'Haliyal',
        taluk: 'Haliyal',
        district: 'Uttara Kannada',
        phone: '+91 98455 66771',
        email: 'transport@communityconnect.in',
        whatsapp: '+91 98455 66771',
        yearsExperience: 11,
        isVerified: true,
        verificationStatus: 'approved',
        rating: 4.8,
        isSample: true
      },
      {
        userId: spUsers[6].id,
        businessName: 'Shetty Highway Tours & Transport',
        description: 'AC Tempo Travellers, Innova Crysta bridal cars, and group shuttle buses connecting Dharwad, Haliyal, and Dandeli.',
        categories: ['transportation'],
        village: 'Dharwad',
        city: 'Dharwad',
        taluk: 'Dharwad',
        district: 'Dharwad',
        phone: '+91 98458 99001',
        email: 'shetty.travels@communityconnect.in',
        whatsapp: '+91 98458 99001',
        yearsExperience: 14,
        isVerified: true,
        verificationStatus: 'approved',
        rating: 4.7,
        isSample: true
      },
      {
        userId: spUsers[8].id,
        businessName: 'Vinayak Village Shuttle & Carriers',
        description: 'Affordable mini-buses, jeeps, and luggage carriers for remote village guest pickups around Kesrolli and Haliyal.',
        categories: ['transportation', 'decoration'],
        village: 'Kesrolli',
        city: 'Kesrolli',
        taluk: 'Haliyal',
        district: 'Uttara Kannada',
        phone: '+91 98459 20202',
        email: 'vinayak.transport@communityconnect.in',
        whatsapp: '+91 98459 20202',
        yearsExperience: 6,
        isVerified: true,
        verificationStatus: 'approved',
        rating: 4.6,
        isSample: true
      }
    ]);

    // 4. Create Services across Catering (5+ providers), Decoration (4+ providers), Transportation (5+ services)
    const services = await Service.bulkCreate([
      // Catering Services (5 providers)
      {
        providerId: providers[0].id,
        category: 'catering',
        title: 'Traditional Uttara Kannada Veg Feast',
        description: 'Complete banana-leaf wedding lunch with 2 sweets (Holige & Payasa), 2 curries, Kosambari, Jolada Rotti, Rice, Sambar, and Buttermilk.',
        images: ['https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=900&q=80'],
        pricingUnit: 'per_person',
        price: 280,
        inclusions: ['2 Sweets (Holige, Payasa)', 'Jolada Rotti & Chapati', '2 Veg Curries & Palya', 'Banana Leaf & Serving Staff', 'Drinking Water'],
        dietaryType: 'veg',
        isSample: true
      },
      {
        providerId: providers[0].id,
        category: 'catering',
        title: 'Royal Village Non-Veg Wedding Package',
        description: 'Hearty rural celebration meal featuring Country Chicken Curry, Mutton Sukka, Biryani/Ghee Rice, Raita, and Dessert.',
        images: ['https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80'],
        pricingUnit: 'per_person',
        price: 420,
        inclusions: ['Chicken & Mutton Gravy', 'Spiced Ghee Rice', 'Chapati & Raita', '1 Sweet Dish', 'Buffet Setup & Staff'],
        dietaryType: 'non_veg',
        isSample: true
      },
      {
        providerId: providers[1].id,
        category: 'catering',
        title: 'Pure Veg Heritage Sadhya (Full Day)',
        description: 'Morning breakfast (Idli/Vada/Kesari Bath) + Grand Wedding Lunch + Evening Tea & Snacks for rural family weddings.',
        images: ['https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80'],
        pricingUnit: 'per_person',
        price: 380,
        inclusions: ['Morning Breakfast', '14-Item Veg Lunch', 'Evening Bhajji & Tea', 'Crockery & Serving Team'],
        dietaryType: 'veg',
        isSample: true
      },
      {
        providerId: providers[2].id,
        category: 'catering',
        title: 'Coastal & Malenadu Combo Feast',
        description: 'Flexible veg + non-veg separate counters so every guest enjoys authentic coastal flavours.',
        images: ['https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80'],
        pricingUnit: 'per_person',
        price: 350,
        inclusions: ['Separate Veg & Non-Veg Counters', 'Fish Fry / Chicken Curry Option', 'Veg Pulao & Sweets', 'Clean Serving Crew'],
        dietaryType: 'both',
        isSample: true
      },
      {
        providerId: providers[3].id,
        category: 'catering',
        title: 'Gramin Economy Wedding Meal (200 Guests Pack)',
        description: 'Fixed transparent package for 200 guests in Kesrolli & Haliyal with zero per-plate surprises.',
        images: ['https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80'],
        pricingUnit: 'per_package',
        price: 48000,
        inclusions: ['Serves up to 200 Guests', 'Veg Pulao, Puri, Kurma, Sweet', 'Papad & Pickle', 'Utensils & Cleanup'],
        dietaryType: 'veg',
        isSample: true
      },
      {
        providerId: providers[4].id,
        category: 'catering',
        title: 'Dandeli Community Lunch Buffet',
        description: 'Clean buffet catering for community meetings, engagements, and receptions up to 500 guests.',
        images: ['https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=900&q=80'],
        pricingUnit: 'per_person',
        price: 240,
        inclusions: ['Welcome Drink', 'Rice, Sambar, 2 Curries', 'Sweet & Ice Cream', 'Buffet Counters'],
        dietaryType: 'veg',
        isSample: true
      },

      // Decoration Services (4 providers)
      {
        providerId: providers[4].id,
        category: 'decoration',
        title: 'Traditional Marigold & Jasmine Mandap',
        description: 'Complete wedding stage decoration with fresh marigold garlands, banana stems, backdrop drapes, and couple seating.',
        images: ['https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80'],
        pricingUnit: 'per_package',
        price: 18000,
        inclusions: ['Fresh Flower Stage Backdrop', 'Bride & Groom Sofa', 'Entrance Torana & Arch', 'Stage Carpet & Lighting'],
        isSample: true
      },
      {
        providerId: providers[3].id,
        category: 'decoration',
        title: 'Waterproof Village Pandal & Lighting',
        description: 'Sturdy 40x60 ft waterproof pandal with side curtains, ceiling fans, and 150-chair seating setup.',
        images: ['https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=80'],
        pricingUnit: 'per_package',
        price: 24000,
        inclusions: ['40x60 ft Waterproof Shamiyana', '150 Covered Chairs', '10 Pedestal Fans', 'Warm LED String Lights'],
        isSample: true
      },
      {
        providerId: providers[5].id,
        category: 'decoration',
        title: 'Royal Floral & Brass Lamp Decor',
        description: 'Premium floral arch, brass deepa stand, and stage floral pillars designed for hall weddings.',
        images: ['https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=80'],
        pricingUnit: 'per_package',
        price: 28000,
        inclusions: ['Orchid & Rose Stage', 'Traditional Brass Lamps', 'Pathway Flower Pots', 'Name Board'],
        isSample: true
      },
      {
        providerId: providers[8].id,
        category: 'decoration',
        title: 'Budget Engagement & Naming Ceremony Decor',
        description: 'Simple, elegant stage backdrop with balloon & floral accents ideal for smaller village functions.',
        images: ['https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&w=900&q=80'],
        pricingUnit: 'per_package',
        price: 9500,
        inclusions: ['Backdrop Frame & Drapes', 'Floral Garland', 'LED Focus Lights', '2 Guest Chairs'],
        isSample: true
      },

      // Transportation Services (5+ options across providers)
      {
        providerId: providers[6].id,
        category: 'transportation',
        title: '45-Seater Non-AC Wedding Guest Bus',
        description: 'Spacious 45-seater bus for transporting relatives and village guests from surrounding villages to the hall.',
        images: ['https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=900&q=80'],
        pricingUnit: 'per_trip',
        price: 6500,
        inclusions: ['45 Passenger Seats', 'Experienced Local Driver', 'Fuel Included up to 100 km', 'Luggage Carrier'],
        vehicleType: '45-Seater Bus',
        passengerCapacity: 45,
        pickupAreas: 'Kesrolli, Haliyal, Alnavar',
        destinationAreas: 'Haliyal, Dandeli, Dharwad',
        isSample: true
      },
      {
        providerId: providers[6].id,
        category: 'transportation',
        title: '17-Seater Tempo Traveller (Family Van)',
        description: 'Comfortable push-back seat Tempo Traveller for bride/groom family travel and airport/railway station pickups.',
        images: ['https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=900&q=80'],
        pricingUnit: 'per_day',
        price: 4200,
        inclusions: ['17 Push-back Seats', 'Music System', 'Driver Allowance Included', 'Up to 150 km/day'],
        vehicleType: 'Tempo Traveller',
        passengerCapacity: 17,
        pickupAreas: 'Haliyal, Dandeli',
        destinationAreas: 'Hubballi, Dharwad, Karwar',
        isSample: true
      },
      {
        providerId: providers[7].id,
        category: 'transportation',
        title: 'Innova Crysta AC Bridal & VIP Car',
        description: 'Clean, decorated AC SUV for bride/groom entry and VIP family members.',
        images: ['https://images.unsplash.com/photo-1549317661-bd82d8be63f9?auto=format&fit=crop&w=900&q=80'],
        pricingUnit: 'per_day',
        price: 3500,
        inclusions: ['7-Seater AC SUV', 'Basic Ribbon Decor', 'Uniformed Driver', '120 km Included'],
        vehicleType: 'AC SUV / Bridal Car',
        passengerCapacity: 7,
        pickupAreas: 'Dharwad, Haliyal, Dandeli',
        destinationAreas: 'Uttara Kannada & Dharwad District',
        isSample: true
      },
      {
        providerId: providers[7].id,
        category: 'transportation',
        title: '32-Seater Mini Coach (AC)',
        description: 'Air-conditioned 32-seater mini coach for comfortable inter-town guest travel.',
        images: ['https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=900&q=80'],
        pricingUnit: 'per_trip',
        price: 8500,
        inclusions: ['32 AC Recliner Seats', 'PA Mic System', 'Fuel up to 120 km'],
        vehicleType: '32-Seater AC Mini Bus',
        passengerCapacity: 32,
        pickupAreas: 'Dharwad, Hubballi',
        destinationAreas: 'Haliyal, Dandeli, Sirsi',
        isSample: true
      },
      {
        providerId: providers[8].id,
        category: 'transportation',
        title: '12-Seater Village Shuttle Cruiser',
        description: 'Rugged 12-seater cruiser jeep ideal for narrow rural roads and multiple village-to-hall shuttle rounds.',
        images: ['https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=80'],
        pricingUnit: 'per_trip',
        price: 2200,
        inclusions: ['12 Passenger Capacity', 'All-Road Rural Access', 'Up to 60 km Shuttle'],
        vehicleType: 'Cruiser Jeep / Shuttle',
        passengerCapacity: 12,
        pickupAreas: 'Kesrolli, Bhagwati, Tergaon',
        destinationAreas: 'Haliyal & Kesrolli Halls',
        isSample: true
      }
    ]);

    // 5. Seed Availability blocks (owner marked maintenance/unavailable dates)
    await Availability.bulkCreate([
      {
        hallId: halls[0].id,
        date: '2026-05-10',
        status: 'unavailable',
        note: 'Annual painting & maintenance',
        updatedById: owner1.id
      },
      {
        hallId: halls[1].id,
        date: '2026-05-18',
        status: 'unavailable',
        note: 'Gram Panchayat function',
        updatedById: owner1.id
      }
    ]);

    // 6. Seed Sample Bookings (Pending & Approved)
    await Booking.bulkCreate([
      {
        hallId: halls[0].id,
        customerId: ravi.id,
        eventDate: '2026-05-24',
        startTime: '08:00',
        endTime: '22:00',
        numberOfGuests: 450,
        eventType: 'wedding',
        specialRequests: 'Need extra water drums in dining hall from 7 AM.',
        totalAmount: 28000,
        status: 'pending',
        contactName: 'Ravi Naik',
        contactEmail: 'ravi@communityconnect.in',
        contactPhone: '+91 98450 11223',
        village: 'Haliyal'
      },
      {
        hallId: halls[2].id,
        customerId: ravi.id,
        eventDate: '2026-04-12',
        startTime: '09:00',
        endTime: '17:00',
        numberOfGuests: 200,
        eventType: 'engagement',
        specialRequests: 'Morning muhurtha setup.',
        totalAmount: 15000,
        status: 'approved',
        ownerNotes: 'Approved! Please pay 25% advance at hall office 7 days prior.',
        contactName: 'Ravi Naik',
        contactEmail: 'ravi@communityconnect.in',
        contactPhone: '+91 98450 11223',
        village: 'Haliyal'
      }
    ]);

    // 7. Seed Sample Enquiries
    await Enquiry.bulkCreate([
      {
        customerId: ravi.id,
        providerId: providers[0].id,
        serviceId: services[0].id,
        category: 'catering',
        eventDate: '2026-05-24',
        guestCount: 450,
        message: 'Looking for traditional veg wedding lunch for 450 guests in Haliyal. Can you include Mango Rasayana?',
        customerPhone: '+91 98450 11223',
        customerEmail: 'ravi@communityconnect.in',
        status: 'responded',
        providerResponse: 'Yes! We can include fresh Mango Rasayana at ₹295 per plate all-inclusive.',
        quotedPrice: 132750,
        respondedAt: new Date()
      },
      {
        customerId: ravi.id,
        providerId: providers[6].id,
        serviceId: services[10].id,
        category: 'transportation',
        eventDate: '2026-05-24',
        guestCount: 45,
        pickupLocation: 'Kesrolli Bus Stop',
        destinationLocation: 'Sri Veerabhadreshwara Samudaya Bhavana, Haliyal',
        message: 'Need 1 bus for morning 7:30 AM pickup from Kesrolli and return at 4:30 PM.',
        customerPhone: '+91 98450 11223',
        customerEmail: 'ravi@communityconnect.in',
        status: 'pending'
      }
    ]);

    // 8. Seed Sample Complaint/Report for Admin Dashboard
    await Report.create({
      reporterId: ravi.id,
      targetType: 'provider',
      targetId: providers[5].id,
      subject: 'Clarification on extra floral charges',
      description: 'Requested confirmation whether transport of flowers to Kesrolli is included in the ₹28,000 package.',
      category: 'pricing_issue',
      status: 'open'
    });

    console.log('✅ CommunityConnect demo data seeded successfully!');
  } catch (error) {
    console.error('❌ Seed error:', error);
  }
};
