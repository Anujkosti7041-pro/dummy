import bcrypt from 'bcryptjs';

// eslint-disable-next-line @typescript-eslint/no-var-requires
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('Starting database seeding...');

  // Create roles
  const adminRole = await prisma.role.upsert({
    where: { name: 'ADMIN' },
    update: {},
    create: {
      name: 'ADMIN',
      description: 'System administrator with full access',
      permissions: ['*'],
    },
  });

  const staffRole = await prisma.role.upsert({
    where: { name: 'STAFF' },
    update: {},
    create: {
      name: 'STAFF',
      description: 'Staff member with limited admin access',
      permissions: ['READ_PRODUCTS', 'MANAGE_APPOINTMENTS', 'VIEW_CUSTOMERS'],
    },
  });

  const customerRole = await prisma.role.upsert({
    where: { name: 'CUSTOMER' },
    update: {},
    create: {
      name: 'CUSTOMER',
      description: 'Regular customer with limited access',
      permissions: ['READ_PRODUCTS', 'CREATE_ORDERS', 'MANAGE_PROFILE'],
    },
  });

  // Create users
  const hashedPassword = await bcrypt.hash('admin123', 12);

  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@lomashwood.com' },
    update: {},
    create: {
      email: 'admin@lomashwood.com',
      password: hashedPassword,
      firstName: 'Admin',
      lastName: 'User',
      phone: '+44 20 7123 4567',
      isActive: true,
      emailVerified: true,
      roleId: adminRole.id,
    },
  });

  const customer1 = await prisma.user.upsert({
    where: { email: 'john.doe@example.com' },
    update: {},
    create: {
      email: 'john.doe@example.com',
      password: hashedPassword,
      firstName: 'John',
      lastName: 'Doe',
      phone: '+44 20 7123 4568',
      isActive: true,
      emailVerified: true,
      roleId: customerRole.id,
    },
  });

  const customer2 = await prisma.user.upsert({
    where: { email: 'jane.smith@example.com' },
    update: {},
    create: {
      email: 'jane.smith@example.com',
      password: hashedPassword,
      firstName: 'Jane',
      lastName: 'Smith',
      phone: '+44 20 7123 4569',
      isActive: true,
      emailVerified: true,
      roleId: customerRole.id,
    },
  });

  // Create categories
  const kitchenCategory = await prisma.category.upsert({
    where: { slug: 'kitchen' },
    update: {},
    create: {
      name: 'Kitchen',
      slug: 'kitchen',
      description: 'Modern kitchen furniture and cabinets',
      sortOrder: 1,
    },
  });

  const bedroomCategory = await prisma.category.upsert({
    where: { slug: 'bedroom' },
    update: {},
    create: {
      name: 'Bedroom',
      slug: 'bedroom',
      description: 'Comfortable bedroom furniture and storage',
      sortOrder: 2,
    },
  });

  // Create colours
  const oakColour = await prisma.colour.upsert({
    where: { name: 'Oak' },
    update: {},
    create: {
      name: 'Oak',
      hexCode: '#D2B48C',
    },
  });

  const walnutColour = await prisma.colour.upsert({
    where: { name: 'Walnut' },
    update: {},
    create: {
      name: 'Walnut',
      hexCode: '#8B4513',
    },
  });

  // Create sizes
  const smallSize = await prisma.size.upsert({
    where: { name: 'Small' },
    update: {},
    create: {
      name: 'Small',
      description: 'Compact furniture for small spaces',
    },
  });

  const mediumSize = await prisma.size.upsert({
    where: { name: 'Medium' },
    update: {},
    create: {
      name: 'Medium',
      description: 'Standard size furniture',
    },
  });

  const largeSize = await prisma.size.upsert({
    where: { name: 'Large' },
    update: {},
    create: {
      name: 'Large',
      description: 'Spacious furniture for large areas',
    },
  });

  // Create products
  const product1 = await prisma.product.upsert({
    where: { slug: 'modern-kitchen-cabinet-set' },
    update: {},
    create: {
      name: 'Modern Kitchen Cabinet Set',
      slug: 'modern-kitchen-cabinet-set',
      description: 'A complete modern kitchen cabinet set with premium oak finish',
      shortDescription: 'Modern oak kitchen cabinets',
      price: 2499.99,
      originalPrice: 2999.99,
      categoryId: kitchenCategory.id,
      colours: { connect: [{ id: oakColour.id }] },
      sizes: { connect: [{ id: mediumSize.id }] },
      styles: ['Modern'],
      finishes: ['Matte'],
      range: 'Kitchen',
      featured: true,
    },
  });

  const product2 = await prisma.product.upsert({
    where: { slug: 'luxury-bedroom-wardrobe' },
    update: {},
    create: {
      name: 'Luxury Bedroom Wardrobe',
      slug: 'luxury-bedroom-wardrobe',
      description: 'Spacious luxury wardrobe with walnut finish and ample storage',
      shortDescription: 'Luxury walnut wardrobe',
      price: 1899.99,
      originalPrice: 2299.99,
      categoryId: bedroomCategory.id,
      colours: { connect: [{ id: walnutColour.id }] },
      sizes: { connect: [{ id: largeSize.id }] },
      styles: ['Luxury'],
      finishes: ['Glossy'],
      range: 'Bedroom',
    },
  });

  // Create inventory
  await prisma.inventory.createMany({
    data: [
      {
        productId: product1.id,
        sizeId: mediumSize.id,
        colourId: oakColour.id,
        quantity: 15,
        availableQuantity: 15,
      },
      {
        productId: product2.id,
        sizeId: largeSize.id,
        colourId: walnutColour.id,
        quantity: 12,
        availableQuantity: 12,
      },
    ],
    skipDuplicates: true,
  });

  // Create pricing
  await prisma.pricing.createMany({
    data: [
      {
        productId: product1.id,
        sizeId: mediumSize.id,
        colourId: oakColour.id,
        basePrice: 2499.99,
      },
      {
        productId: product2.id,
        sizeId: largeSize.id,
        colourId: walnutColour.id,
        basePrice: 1899.99,
      },
    ],
    skipDuplicates: true,
  });

  // Create showroom
  const showroom = await prisma.showroom.upsert({
    where: { slug: 'london-showroom' },
    update: {},
    create: {
      name: 'London Showroom',
      slug: 'london-showroom',
      address: {
        street: '123 High Street',
        city: 'London',
        postalCode: 'SW1A 1AA',
        country: 'UK',
      },
      email: 'london@lomashwood.com',
      phone: '+44 20 7123 4569',
      openingHours: {
        monday: '9:00 - 18:00',
        tuesday: '9:00 - 18:00',
        wednesday: '9:00 - 18:00',
        thursday: '9:00 - 18:00',
        friday: '9:00 - 18:00',
        saturday: '10:00 - 17:00',
        sunday: 'Closed',
      },
      mapUrl: 'https://maps.google.com/?q=lomashwood+london',
      coordinates: { lat: 51.5074, lng: -0.1278 },
      features: ['Parking', 'Wheelchair Access', 'Coffee Bar'],
      sortOrder: 1,
    },
  });

  // Create consultant
  const consultant = await prisma.consultant.upsert({
    where: { email: 'john.smith@lomashwood.com' },
    update: {},
    create: {
      userId: adminUser.id, // Using admin user as consultant for now
      name: 'John Smith',
      email: 'john.smith@lomashwood.com',
      phone: '+44 20 7123 4567',
      specializations: ['KITCHEN', 'BEDROOM'],
      bio: 'Experienced furniture consultant with 10+ years in the industry.',
      rating: 4.8,
      reviewCount: 45,
    },
  });

  // Create appointment
  await prisma.appointment.create({
    data: {
      customerId: customer1.id,
      consultantId: consultant.id,
      showroomId: showroom.id,
      type: 'SHOWROOM',
      serviceType: 'KITCHEN',
      customerDetails: {
        name: 'John Doe',
        email: 'john.doe@example.com',
        phone: '+44 20 7123 4568',
      },
      scheduledDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
      scheduledTime: '14:00',
      duration: 60,
      notes: 'Interested in modern kitchen designs',
    },
  });

  console.log('Database seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
