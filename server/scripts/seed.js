require('dotenv').config();
const mongoose = require('mongoose');
const Tractor = require('../models/Tractor');
const Sale = require('../models/Sale');
const Purchase = require('../models/Purchase');
const SparePart = require('../models/SparePart');
const Bill = require('../models/Bill');
const User = require('../models/User');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mern_showroom';

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Tractor.deleteMany({});
    await Sale.deleteMany({});
    await Purchase.deleteMany({});
    await SparePart.deleteMany({});
    await Bill.deleteMany({});
    console.log('Cleared existing data');

    // Create sample tractors
    const tractors = await Tractor.create([
      {
        model: 'John Deere 5310',
        manufacturer: 'John Deere',
        price: 45000,
        specifications: 'Engine: 53 HP, Transmission: Manual, Capacity: 27 L',
        quantity: 10
      },
      {
        model: 'Massey Ferguson MF 241',
        manufacturer: 'Massey Ferguson',
        price: 35000,
        specifications: 'Engine: 35 HP, Transmission: Syncro, Capacity: 16 L',
        quantity: 15
      },
      {
        model: 'Swaraj 735 FE',
        manufacturer: 'Swaraj',
        price: 28000,
        specifications: 'Engine: 35 HP, Transmission: Manual, Capacity: 14 L',
        quantity: 20
      },
      {
        model: 'Sonalika DI 745 III',
        manufacturer: 'Sonalika',
        price: 31000,
        specifications: 'Engine: 45 HP, Transmission: Synchro, Capacity: 20 L',
        quantity: 12
      }
    ]);
    console.log(`Created ${tractors.length} sample tractors`);

    // Create sample sales
    const sales = await Sale.create([
      {
        tractorId: tractors[0]._id,
        quantity: 2,
        pricePerUnit: 45000,
        totalPrice: 90000,
        customerName: 'Rajesh Kumar',
        paymentStatus: 'pending'
      },
      {
        tractorId: tractors[1]._id,
        quantity: 1,
        pricePerUnit: 35000,
        totalPrice: 35000,
        customerName: 'Priya Singh',
        paymentStatus: 'completed'
      },
      {
        tractorId: tractors[2]._id,
        quantity: 3,
        pricePerUnit: 28000,
        totalPrice: 84000,
        customerName: 'Amit Patel',
        paymentStatus: 'pending'
      }
    ]);
    console.log(`Created ${sales.length} sample sales`);

    // Create sample purchases
    const purchases = await Purchase.create([
      {
        tractorId: tractors[0]._id,
        quantity: 5,
        costPerUnit: 40000,
        totalCost: 200000,
        supplierName: 'Agricultural Supplies Co.',
        paymentStatus: 'completed'
      },
      {
        tractorId: tractors[1]._id,
        quantity: 3,
        costPerUnit: 32000,
        totalCost: 96000,
        supplierName: 'Farm Equipment Dealers',
        paymentStatus: 'pending'
      },
      {
        tractorId: tractors[3]._id,
        quantity: 4,
        costPerUnit: 28000,
        totalCost: 112000,
        supplierName: 'Regional Tractor Distributor',
        paymentStatus: 'pending'
      }
    ]);
    console.log(`Created ${purchases.length} sample purchases`);

    // Create sample spare parts
    const spareParts = await SparePart.create([
      {
        name: 'Engine Oil Filter',
        part_code: 'OIL-001',
        category: 'Filters',
        price: 250,
        quantity: 50,
        supplier: 'Lubricants Pro'
      },
      {
        name: 'Air Filter',
        part_code: 'AIR-001',
        category: 'Filters',
        price: 180,
        quantity: 40,
        supplier: 'Lubricants Pro'
      },
      {
        name: 'Spark Plug',
        part_code: 'SPARK-001',
        category: 'Ignition',
        price: 150,
        quantity: 100,
        supplier: 'Electrical Parts Ltd'
      },
      {
        name: 'Radiator Cap',
        part_code: 'RAD-001',
        category: 'Cooling',
        price: 320,
        quantity: 25,
        supplier: 'Cooling Systems Inc'
      },
      {
        name: 'Tire (18.4 x 34)',
        part_code: 'TIRE-001',
        category: 'Tires',
        price: 5500,
        quantity: 30,
        supplier: 'Tire Warehouse'
      }
    ]);
    console.log(`Created ${spareParts.length} sample spare parts`);

    // Create sample bills
    const bills = await Bill.create([
      {
        billNumber: 'BILL-001',
        billType: 'sale',
        itemName: 'John Deere 5310 x 2',
        totalAmount: 90000,
        grandTotal: 90000,
        partyName: 'Rajesh Kumar',
        paymentStatus: 'pending',
        notes: 'Delivery scheduled for next week'
      },
      {
        billNumber: 'BILL-002',
        billType: 'purchase',
        itemName: 'Massey Ferguson MF 241 x 3',
        totalAmount: 96000,
        grandTotal: 96000,
        partyName: 'Farm Equipment Dealers',
        paymentStatus: 'pending',
        notes: 'Payment due on delivery'
      },
      {
        billNumber: 'BILL-003',
        billType: 'spare_parts',
        itemName: 'Engine Oil Filter x 5, Air Filter x 3, Spark Plug x 10',
        totalAmount: 3360,
        grandTotal: 3360,
        partyName: 'Service Department',
        paymentStatus: 'completed',
        notes: 'Maintenance stock replenishment'
      }
    ]);
    console.log(`Created ${bills.length} sample bills`);

    // Create a sample user for testing
    const testUser = await User.create({
      email: 'demo@showroom.com',
      password: 'demo123' // Will be hashed by the pre-save hook
    });
    console.log('Created test user: demo@showroom.com / demo123');

    console.log('\n✅ Database seeding completed successfully!');
    console.log('Test user credentials:');
    console.log('  Email: demo@showroom.com');
    console.log('  Password: demo123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
    process.exit(1);
  }
}

// Run seed function
seedDatabase();
